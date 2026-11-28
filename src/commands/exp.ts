import { SlashCommandBuilder } from 'discord.js';
import { expAtLevel } from '../core/formulas.js';
import { formatCommaFixed0, formatCommaInt } from '../core/format.js';
import { BotReply, SlashCommand, sendBotReply, singleEmbed } from './types.js';

export function buildExpReply(currLevel: number): BotReply {
  const description =
    `Level **${formatCommaInt(currLevel)}** is at **${formatCommaFixed0(expAtLevel(currLevel))}** exp!\n` +
    `You need **${formatCommaFixed0(expAtLevel(currLevel + 1) - expAtLevel(currLevel))}** experience to reach Level **${formatCommaInt(currLevel + 1)}**!`;

  return singleEmbed('Experience Calculation', description);
}

export const expCommand: SlashCommand = {
  data: new SlashCommandBuilder()
    .setName('exp')
    .setDescription('Calculates the experience at the current base level')
    .addIntegerOption((option) =>
      option
        .setName('level')
        .setDescription('enter current exp level')
        .setMinValue(0)
        .setMaxValue(1000)
        .setRequired(true),
    ),
  async execute(interaction) {
    const currLevel = interaction.options.getInteger('level', true);
    await sendBotReply(interaction, buildExpReply(currLevel));
  },
};
