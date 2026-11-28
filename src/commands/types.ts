import {
  ChatInputCommandInteraction,
  EmbedBuilder,
  MessageFlags,
  SlashCommandBuilder,
  SlashCommandOptionsOnlyBuilder,
} from 'discord.js';
import { EMBED_COLOR } from '../config/constants.js';

export interface EmbedSpec {
  title?: string;
  color: number;
  description: string;
}

export type BotReply =
  | {
      type: 'embeds';
      embeds: EmbedSpec[];
    }
  | {
      type: 'ephemeral';
      content: string;
    };

export interface SlashCommand {
  data: SlashCommandBuilder | SlashCommandOptionsOnlyBuilder;
  execute(interaction: ChatInputCommandInteraction): Promise<void>;
}

export function singleEmbed(title: string, description: string): BotReply {
  return {
    type: 'embeds',
    embeds: [{ title, color: EMBED_COLOR, description }],
  };
}

export function ephemeralError(content: string): BotReply {
  return {
    type: 'ephemeral',
    content,
  };
}

export async function sendBotReply(
  interaction: ChatInputCommandInteraction,
  reply: BotReply,
): Promise<void> {
  if (reply.type === 'ephemeral') {
    await interaction.reply({
      content: reply.content,
      flags: MessageFlags.Ephemeral,
    });
    return;
  }

  const embeds = reply.embeds.map((spec) => {
    const builder = new EmbedBuilder().setColor(spec.color).setDescription(spec.description);
    if (spec.title !== undefined) {
      builder.setTitle(spec.title);
    }
    return builder;
  });

  await interaction.reply({ embeds });
}
