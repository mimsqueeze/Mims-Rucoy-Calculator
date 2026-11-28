import { SlashCommandBuilder } from 'discord.js';
import { EMOJIS } from '../config/constants.js';
import { expAtLevel } from '../core/formulas.js';
import { formatCommaFixed0, formatCommaFixed1, formatCommaInt } from '../core/format.js';
import { BotReply, SlashCommand, ephemeralError, sendBotReply, singleEmbed } from './types.js';

export function buildGrindReply(base1: number, base2: number, grindRate = 2000000): BotReply {
  if (base1 > base2) {
    return ephemeralError('Goal level must be greater than current level');
  }

  const expNeeded = expAtLevel(base2) - expAtLevel(base1);
  const description =
    `Initial Level: **${formatCommaInt(base1)}** ${EMOJIS.slimeLord} Goal Level: **${formatCommaInt(base2)}** ${EMOJIS.slimeLord} Grindrate: **${formatCommaInt(grindRate)}** Exp/Hour\n` +
    `You need **${formatCommaFixed0(expNeeded)}** experience until you reach base level **${formatCommaInt(base2)}**!\n` +
    `This is around **${formatCommaFixed1((60 * expNeeded) / grindRate)}** minutes, or **${formatCommaFixed1(expNeeded / grindRate)}** hours of grinding at a rate of **${formatCommaInt(grindRate)}** exp/hr!`;

  return singleEmbed('Grinding Calculation', description);
}

export const grindCommand: SlashCommand = {
  data: new SlashCommandBuilder()
    .setName('grind')
    .setDescription('Calculates the experience needed to reach a certain base level')
    .addIntegerOption((option) =>
      option
        .setName('base1')
        .setDescription('enter current base level')
        .setMinValue(0)
        .setMaxValue(1000)
        .setRequired(true),
    )
    .addIntegerOption((option) =>
      option
        .setName('base2')
        .setDescription('enter goal base level')
        .setMinValue(1)
        .setMaxValue(1001)
        .setRequired(true),
    )
    .addIntegerOption((option) =>
      option
        .setName('grindrate')
        .setDescription('grind rate in exp/hour')
        .setMinValue(1)
        .setMaxValue(1000000000)
        .setRequired(false),
    ),
  async execute(interaction) {
    const base1 = interaction.options.getInteger('base1', true);
    const base2 = interaction.options.getInteger('base2', true);
    const grindRate = interaction.options.getInteger('grindrate') ?? 2000000;
    await sendBotReply(interaction, buildGrindReply(base1, base2, grindRate));
  },
};
