import { SlashCommandBuilder } from 'discord.js';
import { EMOJIS } from '../config/constants.js';
import { MOBS } from '../data/mobs.js';
import {
  autoMaxRawDamage,
  autoMinRawDamage,
  critAccuracy,
  maxCritDamage,
  maxDamage,
  maxRawCritDamage,
  minDamage,
  normalAccuracy,
  specialMagicMaxRawDamage,
  specialMagicMinRawDamage,
  specialMeldistMaxRawDamage,
  specialMeldistMinRawDamage,
} from '../core/formulas.js';
import { toJavaInt } from '../core/format.js';
import { BotReply, SlashCommand, sendBotReply, singleEmbed } from './types.js';

export function buildDmgReply(
  attackType: number,
  mob: number,
  base: number,
  stat: number,
  buff: number,
  weaponAtk: number,
): BotReply {
  const header = `Base: **${base}** ${EMOJIS.slimeLord} Stat: **${stat}** ${EMOJIS.slimeLord} Buffs: **+${buff}** ${EMOJIS.slimeLord} Weapon: **${weaponAtk} Atk **\n`;
  let attackTypeString = '';

  const stat1 = stat + buff;
  let minRaw: number;
  let maxRaw: number;

  if (attackType === 0) {
    minRaw = autoMinRawDamage(stat1, weaponAtk, base);
    maxRaw = autoMaxRawDamage(stat1, weaponAtk, base);
    attackTypeString = 'Auto';
  } else if (attackType === 3) {
    minRaw = specialMagicMinRawDamage(stat1, weaponAtk, base);
    maxRaw = specialMagicMaxRawDamage(stat1, weaponAtk, base);
    attackTypeString = 'Special :fire:';
  } else {
    minRaw = specialMeldistMinRawDamage(stat1, weaponAtk, base);
    maxRaw = specialMeldistMaxRawDamage(stat1, weaponAtk, base);
    if (attackType === 1) {
      attackTypeString = 'Special :crossed_swords:';
    } else {
      attackTypeString = 'Special :bow_and_arrow:';
    }
  }

  const maxRawCrit = maxRawCritDamage(maxRaw);
  const minDmg = minDamage(minRaw, mob);
  const maxDmg = maxDamage(maxRaw, mob);
  const maxCritDmg = maxCritDamage(maxRawCrit, mob);

  const normAcc = normalAccuracy(maxRaw, minRaw, mob);
  const cAcc = critAccuracy(maxRawCrit, maxRaw, mob);

  const str0 = `Mob: **${MOBS[mob].name}${MOBS[mob].emoji}**\n`;

  let str1: string;
  if (normAcc === 1.0) {
    str1 = `Min. Damage (${attackTypeString}): **${toJavaInt(minDmg)}** ${EMOJIS.slimeLord} Max. Damage (${attackTypeString}): **${toJavaInt(maxDmg)}**\n`;
  } else if (normAcc > 0) {
    str1 = `Max. Damage (${attackTypeString}): **${toJavaInt(maxDmg)}**\n`;
  } else {
    str1 = "You aren't strong enough to deal normal damage to this mob.";
  }

  let str2: string;
  if (cAcc > 0) {
    str2 = `Maximum Critical Damage (${attackTypeString}): **${toJavaInt(maxCritDmg)}**\n`;
  } else {
    str2 = "You aren't strong enough to deal critical damage to this mob.";
  }

  return singleEmbed(`${attackTypeString} Damage Calculation`, header + str0 + str1 + str2);
}

export const dmgCommand: SlashCommand = {
  data: new SlashCommandBuilder()
    .setName('dmg')
    .setDescription('Calculates the auto-damage you do to a certain group of mobs')
    .addIntegerOption((option) =>
      option
        .setName('attacktype')
        .setDescription('enter attacktype')
        .addChoices(
          { name: 'Auto', value: 0 },
          { name: 'Special (Melee)', value: 1 },
          { name: 'Special (Distance)', value: 2 },
          { name: 'Special (Magic)', value: 3 },
        )
        .setRequired(true),
    )
    .addIntegerOption((option) =>
      option
        .setName('mob')
        .setDescription('enter mob ID (Do /moblist for the list of mob IDs)')
        .setMinValue(1)
        .setMaxValue(40)
        .setRequired(true),
    )
    .addIntegerOption((option) =>
      option
        .setName('weaponatk')
        .setDescription('enter weapon attack')
        .setMinValue(4)
        .setMaxValue(100)
        .setRequired(true),
    )
    .addIntegerOption((option) =>
      option
        .setName('base')
        .setDescription('enter base level')
        .setMinValue(0)
        .setMaxValue(1000)
        .setRequired(true),
    )
    .addIntegerOption((option) =>
      option
        .setName('stat')
        .setDescription('enter stat level')
        .setMinValue(5)
        .setMaxValue(1000)
        .setRequired(true),
    )
    .addIntegerOption((option) =>
      option
        .setName('buff')
        .setDescription('enter buffs')
        .setMinValue(0)
        .setMaxValue(100)
        .setRequired(false),
    ),
  async execute(interaction) {
    const attackType = interaction.options.getInteger('attacktype', true);
    const mob = interaction.options.getInteger('mob', true);
    const base = interaction.options.getInteger('base', true);
    const stat = interaction.options.getInteger('stat', true);
    const buff = interaction.options.getInteger('buff') ?? 0;
    const weaponAtk = interaction.options.getInteger('weaponatk', true);
    await sendBotReply(interaction, buildDmgReply(attackType, mob, base, stat, buff, weaponAtk));
  },
};
