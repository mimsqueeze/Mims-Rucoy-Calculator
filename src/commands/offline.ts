import { SlashCommandBuilder } from 'discord.js';
import { EMOJIS } from '../config/constants.js';
import { findStatLevel, statTicks } from '../core/formulas.js';
import {
  formatCommaFixed0,
  formatCommaFixed1,
  formatCommaInt,
  formatJavaDouble,
} from '../core/format.js';
import { BotReply, SlashCommand, ephemeralError, sendBotReply, singleEmbed } from './types.js';

export function buildOfflineReply(stat1: number, stat2 = 0, hours = 0): BotReply {
  if (stat2 > 0 && hours <= 0) {
    if (stat1 > stat2) {
      return ephemeralError('Stat2 must be greater than Stat1');
    }

    const ticks1 = statTicks(stat1);
    const ticks2 = statTicks(stat2);
    const totalTicks = ticks2 - ticks1;

    const description =
      `Initial Stat: ** ${formatCommaInt(stat1)} **${EMOJIS.slimeLord} Goal Stat: **${formatCommaInt(stat2)}**\n` +
      `You need approximately** ${formatCommaFixed0(totalTicks)}** ticks until you reach stat level **${formatCommaInt(stat2)}**!\n` +
      `This is around **${formatCommaFixed1((totalTicks * 60) / 600)}** minutes, or **${formatCommaFixed1(totalTicks / 600)}** hours of offline training at **600** exp/hr`;

    return singleEmbed('Stat Calculation', description);
  }

  if (hours > 0 && stat2 <= 0) {
    const ticksTrained = 600 * hours;
    const ticks1 = statTicks(stat1);
    const ticks2 = ticksTrained + ticks1;
    const newStat = Math.round(100.0 * findStatLevel(ticks2)) / 100.0;

    if (newStat < 5) {
      return ephemeralError('Something went wrong: Could not find new stat');
    }

    const description =
      `Initial Stat: ** ${formatCommaInt(stat1)} **${EMOJIS.slimeLord} Hours: **${formatCommaInt(hours)}**\n` +
      `Your new stat will be approximately: **${formatJavaDouble(newStat)}** with **${hours}** hours of offline training`;

    return singleEmbed('Stat Calculation', description);
  }

  return singleEmbed('Stat Calculation', 'Something went wrong: Please enter either hours OR stat2');
}

export const offlineCommand: SlashCommand = {
  data: new SlashCommandBuilder()
    .setName('offline')
    .setDescription(
      'Calculates the time needed between stat1 and stat2, or the stat gain from a specified hours',
    )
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
        .setRequired(false),
    )
    .addIntegerOption((option) =>
      option
        .setName('hours')
        .setDescription('enter hours of offline training')
        .setMinValue(0)
        .setMaxValue(1000000)
        .setRequired(false),
    ),
  async execute(interaction) {
    const stat1 = interaction.options.getInteger('stat1', true);
    const stat2 = interaction.options.getInteger('stat2') ?? 0;
    const hours = interaction.options.getInteger('hours') ?? 0;
    await sendBotReply(interaction, buildOfflineReply(stat1, stat2, hours));
  },
};
