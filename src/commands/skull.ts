import { SlashCommandBuilder } from 'discord.js';
import { EMOJIS } from '../config/constants.js';
import { formatCommaInt } from '../core/format.js';
import { BotReply, SlashCommand, sendBotReply, singleEmbed } from './types.js';

export function buildSkullReply(currLevel: number): BotReply {
  const description =
    `Base Level: **${formatCommaInt(currLevel)}**\n` +
    `Gold Needed for **Yellow Skull**${EMOJIS.skullYellow}: **${formatCommaInt(150 * currLevel)}** ${EMOJIS.gold}\n` +
    `Gold Needed for **Orange Skull**${EMOJIS.skullOrange}: **${formatCommaInt(150 * 4 * currLevel)}** ${EMOJIS.gold}\n` +
    `Gold Needed for **Red Skull**${EMOJIS.skullRed}: **${formatCommaInt(150 * 13 * currLevel)}** ${EMOJIS.gold}\n` +
    `Gold Needed for **Black Skull**${EMOJIS.skullBlack}: **${formatCommaInt(150 * 40 * currLevel)}** ${EMOJIS.gold}`;

  return singleEmbed('Skulling Gold Calculation', description);
}

export const skullCommand: SlashCommand = {
  data: new SlashCommandBuilder()
    .setName('skull')
    .setDescription('Calculates the amount of gold needed for skulling')
    .addIntegerOption((option) =>
      option
        .setName('base')
        .setDescription('enter current base level')
        .setMinValue(0)
        .setMaxValue(1000)
        .setRequired(true),
    ),
  async execute(interaction) {
    const currLevel = interaction.options.getInteger('base', true);
    await sendBotReply(interaction, buildSkullReply(currLevel));
  },
};
