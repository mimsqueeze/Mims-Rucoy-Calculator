import { ActivityType, Client, Events, MessageFlags } from 'discord.js';
import { ALL_COMMANDS, COMMAND_MAP } from './commands/index.js';
import { ACTIVITY_TEXT } from './config/constants.js';
import { loadConfig } from './config/env.js';
import { CommandLogger } from './core/command-logger.js';

async function main(): Promise<void> {
  const config = loadConfig();
  const commandLogger = new CommandLogger(config.commandsLogPath);

  const client = new Client({
    // Zero intents matches original v4.1 (EnumSet.noneOf) and avoids caching 4,000+ guilds in RAM
    intents: [],
    // Automatically shards inside a single lightweight process for bots in 2,500+ servers
    shards: 'auto',
    presence: {
      status: 'online',
      activities: [{ name: ACTIVITY_TEXT, type: ActivityType.Playing }],
    },
  });

  client.on(Events.ShardReady, (shardId) => {
    console.log(`Shard ${shardId} is ready`);
  });

  client.on(Events.ShardReconnecting, (shardId) => {
    console.log(`Shard ${shardId} is reconnecting...`);
  });

  client.on(Events.ShardError, (err, shardId) => {
    console.error(`Shard ${shardId} encountered an error:`, err);
  });

  client.once(Events.ClientReady, async (readyClient) => {
    console.log(
      `Logged in as ${readyClient.user.tag} across ${readyClient.ws.shards.size} shard(s)`,
    );

    const commandPayload = ALL_COMMANDS.map((cmd) => cmd.data.toJSON());
    try {
      if (config.guildId) {
        await readyClient.application.commands.set(commandPayload, config.guildId);
        console.log(`Registered ${commandPayload.length} slash commands to guild ${config.guildId}`);
      } else {
        await readyClient.application.commands.set(commandPayload);
        console.log(`Registered ${commandPayload.length} global slash commands`);
      }
    } catch (err) {
      console.error('Failed to register slash commands:', err);
    }
  });

  client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isChatInputCommand()) {
      return;
    }

    // Match original v4.1 behavior: ignore DM slash command interactions
    if (!interaction.guildId) {
      return;
    }

    void commandLogger.record(interaction.commandName);

    const command = COMMAND_MAP.get(interaction.commandName);
    if (!command) {
      await interaction.reply({
        content: "I can't handle that command right now :(",
        flags: MessageFlags.Ephemeral,
      });
      return;
    }

    try {
      await command.execute(interaction);
    } catch (err) {
      console.error(`Error executing /${interaction.commandName}:`, err);
      const replyOptions = {
        content: "I can't handle that command right now :(",
        flags: MessageFlags.Ephemeral as const,
      };
      if (interaction.replied || interaction.deferred) {
        await interaction.followUp(replyOptions).catch(() => {});
      } else {
        await interaction.reply(replyOptions).catch(() => {});
      }
    }
  });

  const shutdown = (signal: string) => {
    console.log(`Received ${signal}, shutting down...`);
    client.destroy();
    process.exit(0);
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));

  await client.login(config.token);
}

main().catch((err) => {
  console.error('Fatal startup error:', err);
  process.exit(1);
});
