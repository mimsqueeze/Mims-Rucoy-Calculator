import { SlashCommandBuilder } from 'discord.js';
import { EMOJIS } from '../config/constants.js';
import { formatCommaInt } from '../core/format.js';
import { BotReply, SlashCommand, sendBotReply, singleEmbed } from './types.js';

export function buildPotionCostReply(numpots: number): BotReply {
  const pots = BigInt(Math.trunc(numpots));
  const description =
    `Potion Number: **${formatCommaInt(pots)}**\n` +
    `Gold Needed for **Potion**${EMOJIS.manaPotion}${EMOJIS.healthPotion}: **${formatCommaInt(pots * 50n)}** ${EMOJIS.gold}\n` +
    `Gold Needed for **Greater Potion**${EMOJIS.greaterManaPotion}${EMOJIS.greaterHealthPotion}: **${formatCommaInt(pots * 150n)}** ${EMOJIS.gold}\n` +
    `Gold Needed for **Super Potion**${EMOJIS.superManaPotion}${EMOJIS.superHealthPotion}: **${formatCommaInt(pots * 350n)}** ${EMOJIS.gold}\n` +
    `Gold Needed for **Ultimate Potion**${EMOJIS.ultimateManaPotion}${EMOJIS.ultimateHealthPotion}: **${formatCommaInt(pots * 650n)}** ${EMOJIS.gold}`;

  return singleEmbed('Potion Gold Calculation', description);
}

export const potioncostCommand: SlashCommand = {
  data: new SlashCommandBuilder()
    .setName('potioncost')
    .setDescription('Calculates the amount of gold needed for potions')
    .addIntegerOption((option) =>
      option
        .setName('numpotions')
        .setDescription('enter number of desired potions')
        .setMinValue(1)
        .setMaxValue(9007199254740991)
        .setRequired(true),
    ),
  async execute(interaction) {
    const numpots = interaction.options.getInteger('numpotions', true);
    await sendBotReply(interaction, buildPotionCostReply(numpots));
  },
};
