import { REST, Routes } from 'discord.js';
import { ALL_COMMANDS } from './commands/index.js';
import { loadConfig } from './config/env.js';

interface DiscordApplicationResponse {
  id: string;
}

async function register(): Promise<void> {
  const config = loadConfig();
  const rest = new REST({ version: '10' }).setToken(config.token);
  const body = ALL_COMMANDS.map((cmd) => cmd.data.toJSON());

  const app = (await rest.get(Routes.oauth2CurrentApplication())) as DiscordApplicationResponse;
  if (config.guildId) {
    await rest.put(Routes.applicationGuildCommands(app.id, config.guildId), { body });
    console.log(`Registered ${body.length} commands to guild ${config.guildId}`);
  } else {
    await rest.put(Routes.applicationCommands(app.id), { body });
    console.log(`Registered ${body.length} global commands`);
  }
}

register().catch((err) => {
  console.error('Failed to register slash commands:', err);
  process.exit(1);
});
