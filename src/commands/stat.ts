import { SlashCommandBuilder } from 'discord.js';
import { EMOJIS } from '../config/constants.js';
import { statTicks } from '../core/formulas.js';
import { formatCommaFixed0, formatCommaFixed1, formatCommaInt } from '../core/format.js';
import { BotReply, SlashCommand, ephemeralError, sendBotReply, singleEmbed } from './types.js';

export function buildStatReply(stat1: number, stat2: number, statRate = -1): BotReply {
  if (stat1 > stat2) {
    return ephemeralError('stat2 must be greater than stat1');
  }

  const ticks1 = statTicks(stat1);
  const ticks2 = statTicks(stat2);
  const totalTicks = ticks2 - ticks1;

  if (statRate !== -1) {
    const description =
      `Initial Stat: ** ${formatCommaInt(stat1)} **${EMOJIS.slimeLord} Goal Stat: **${formatCommaInt(stat2)}**\n` +
      `You need approximately** ${formatCommaFixed0(totalTicks)}** ticks until you reach stat level **${formatCommaInt(stat2)}**!\n` +
      `This is around **${formatCommaFixed1((totalTicks * 60) / statRate)}** minutes, or **${formatCommaFixed1(totalTicks / statRate)}** hours of training at a rate of **${formatCommaInt(statRate)}** exp/hr!`;

    return singleEmbed('Stat Calculation', description);
  }

  const truncatedTicks = BigInt(Math.trunc(totalTicks));
  const mana1 = (50n * truncatedTicks) / 4n;
  const mana15 = (50n * truncatedTicks) / 6n;
  const mana2 = (50n * truncatedTicks) / 8n;
  const mana25 = (50n * truncatedTicks) / 10n;

  const description =
    `Initial Stat: ** ${formatCommaInt(stat1)} **${EMOJIS.slimeLord} Goal Stat: **${formatCommaInt(stat2)}**\n` +
    `You need approximately** ${formatCommaFixed0(totalTicks)}** ticks until you reach stat level **${formatCommaInt(stat2)}**!\n` +
    '\n' +
    `This is around **${formatCommaFixed1((totalTicks * 60) / 3600)}** minutes, or **${formatCommaFixed1(totalTicks / 3600)}** hours of afk training without bonuses!\n` +
    `This is around **${formatCommaFixed1((totalTicks * 60) / 14400)}** minutes, or **${formatCommaFixed1(totalTicks / 14400)}** hours of **4-tick** power training without bonuses!\n` +
    `Which will cost you around **${formatCommaInt(mana1 / 100n)}${EMOJIS.manaPotion}**, **${formatCommaInt(mana1 / 250n)}${EMOJIS.greaterManaPotion}**, **${formatCommaInt(mana1 / 500n)}${EMOJIS.superManaPotion}**, or **${formatCommaInt(mana1 / 750n)}${EMOJIS.ultimateManaPotion}**\n` +
    '\n' +
    `This is around **${formatCommaFixed1((totalTicks * 60) / (3600 * 1.5))}** minutes, or **${formatCommaFixed1(totalTicks / (3600 * 1.5))}** hours of afk training with a **1.5x** bonus!\n` +
    `This is around **${formatCommaFixed1((totalTicks * 60) / (14400 * 1.5))}** minutes, or **${formatCommaFixed1(totalTicks / (14400 * 1.5))}** hours of **4-tick** power training with a **1.5x** bonus!\n` +
    `Which will cost you around **${formatCommaInt(mana15 / 100n)}${EMOJIS.manaPotion}**, **${formatCommaInt(mana15 / 250n)}${EMOJIS.greaterManaPotion}**, **${formatCommaInt(mana15 / 500n)}${EMOJIS.superManaPotion}**, or **${formatCommaInt(mana15 / 750n)}${EMOJIS.ultimateManaPotion}**\n` +
    '\n' +
    `This is around **${formatCommaFixed1((totalTicks * 60) / (3600 * 2))}** minutes, or **${formatCommaFixed1(totalTicks / (3600 * 2))}** hours of afk training with a **2x** bonus!\n` +
    `This is around **${formatCommaFixed1((totalTicks * 60) / (14400 * 2))}** minutes, or **${formatCommaFixed1(totalTicks / (14400 * 2))}** hours of **4-tick** power training with a **2x** bonus!\n` +
    `Which will cost you around **${formatCommaInt(mana2 / 100n)}${EMOJIS.manaPotion}**, **${formatCommaInt(mana2 / 250n)}${EMOJIS.greaterManaPotion}**, **${formatCommaInt(mana2 / 500n)}${EMOJIS.superManaPotion}**, or **${formatCommaInt(mana2 / 750n)}${EMOJIS.ultimateManaPotion}**\n` +
    '\n' +
    `This is around **${formatCommaFixed1((totalTicks * 60) / (3600 * 2.5))}** minutes, or **${formatCommaFixed1(totalTicks / (3600 * 2.5))}** hours of afk training with a **2.5x** bonus!\n` +
    `This is around **${formatCommaFixed1((totalTicks * 60) / (14400 * 2.5))}** minutes, or **${formatCommaFixed1(totalTicks / (14400 * 2.5))}** hours of **4-tick** power training with a **2.5x** bonus!\n` +
    `Which will cost you around **${formatCommaInt(mana25 / 100n)}${EMOJIS.manaPotion}**, **${formatCommaInt(mana25 / 250n)}${EMOJIS.greaterManaPotion}**, **${formatCommaInt(mana25 / 500n)}${EMOJIS.superManaPotion}**, or **${formatCommaInt(mana25 / 750n)}${EMOJIS.ultimateManaPotion}**\n`;

  return singleEmbed('Stat Calculation', description);
}

export const statCommand: SlashCommand = {
  data: new SlashCommandBuilder()
    .setName('stat')
    .setDescription('Calculates the amount of ticks and time needed to reach a certain stat level')
    .addIntegerOption((option) =>
      option
        .setName('stat1')
        .setDescription('enter current stat level')
        .setMinValue(5)
        .setMaxValue(1000)
        .setRequired(true),
    )
    .addIntegerOption((option) =>
      option
        .setName('stat2')
        .setDescription('enter goal stat level')
        .setMinValue(5)
        .setMaxValue(1000)
        .setRequired(true),
    )
    .addIntegerOption((option) =>
      option
        .setName('statrate')
        .setDescription('enter exp per hour')
        .setMinValue(1)
        .setMaxValue(36000)
        .setRequired(false),
    ),
  async execute(interaction) {
    const stat1 = interaction.options.getInteger('stat1', true);
    const stat2 = interaction.options.getInteger('stat2', true);
    const statRate = interaction.options.getInteger('statrate') ?? -1;
    await sendBotReply(interaction, buildStatReply(stat1, stat2, statRate));
  },
};
