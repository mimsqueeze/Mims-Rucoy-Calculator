import { SlashCommandBuilder } from 'discord.js';
import { EMOJIS } from '../config/constants.js';
import { MOBS } from '../data/mobs.js';
import { WEAPONS, getAllWeaponEmojis } from '../data/weapons.js';
import {
  accuracy,
  autoMaxRawDamage,
  autoMinRawDamage,
  averageDamage,
  maxCritDamage,
  maxDamage,
  maxRawCritDamage,
  maxTickrate,
  minDamage,
  powerTickrate,
  specialMagicMaxRawDamage,
  specialMagicMinRawDamage,
  specialMeldistMaxRawDamage,
  specialMeldistMinRawDamage,
  threshold,
  tickrate,
  timeToKill,
  totalAccuracy,
} from '../core/formulas.js';
import { splitMinSec, toJavaInt } from '../core/format.js';
import { BotReply, SlashCommand, sendBotReply, singleEmbed } from './types.js';

export function buildWeaponReply(
  attackType: number,
  mob: number,
  base: number,
  stat: number,
  buff = 0,
): BotReply {
  const header = `Mob: **${MOBS[mob].name}${MOBS[mob].emoji}${EMOJIS.slimeLord}** Base: **${base}** ${EMOJIS.slimeLord} Stat: **${stat}** ${EMOJIS.slimeLord} Buffs: **+${buff}** \n`;
  let attackStrings: [string, string];
  let str1 = '';
  let str3 = '';

  let tick = 1;
  let minRaw = 0;
  let maxRaw = 0;
  let maxRawCrit = 0;
  let acc = 0;

  let thresh: number;
  if (attackType === 0) {
    thresh = 0.1749;
    attackStrings = ['(Auto)', 'train'];
  } else if (attackType === 1) {
    tick = 4;
    thresh = threshold(tick);
    attackStrings = ['(Spec)', 'power train **Melee :crossed_swords:**'];
  } else if (attackType === 2) {
    tick = 4;
    thresh = threshold(tick);
    attackStrings = ['(Spec)', 'power train **Distance :bow_and_arrow:**'];
  } else {
    tick = 4;
    thresh = threshold(tick);
    attackStrings = ['(Spec)', 'power train **Magic :fire:**'];
  }

  let pos = 0;
  for (let x = 0; x < WEAPONS.length; x++) {
    const stat1 = stat + buff + WEAPONS[x].buffs;
    if (attackType === 0) {
      minRaw = autoMinRawDamage(stat1, WEAPONS[x].attack, base);
      maxRaw = autoMaxRawDamage(stat1, WEAPONS[x].attack, base);
      maxRawCrit = maxRawCritDamage(maxRaw);
      acc = accuracy(maxRawCrit, maxRaw, minRaw, mob);
    } else if (attackType === 1 || attackType === 2) {
      minRaw = specialMeldistMinRawDamage(stat1, WEAPONS[x].attack, base);
      maxRaw = specialMeldistMaxRawDamage(stat1, WEAPONS[x].attack, base);
      maxRawCrit = maxRawCritDamage(maxRaw);
      acc = accuracy(maxRawCrit, maxRaw, minRaw, mob);
    } else {
      minRaw = specialMagicMinRawDamage(stat1, WEAPONS[x].attack, base);
      maxRaw = specialMagicMaxRawDamage(stat1, WEAPONS[x].attack, base);
      maxRawCrit = maxRawCritDamage(maxRaw);
      acc = accuracy(maxRawCrit, maxRaw, minRaw, mob);
    }

    if (acc >= thresh) {
      pos = x;
      break;
    }
  }

  const stat2 = stat + buff + WEAPONS[pos].buffs;

  const minDmg = minDamage(minRaw, mob);
  const maxDmg = maxDamage(maxRaw, mob);
  const maxCritDmg = maxCritDamage(maxRawCrit, mob);
  const avgDmg = averageDamage(acc, maxDmg, minDmg, maxCritDmg);
  const maxTr = maxTickrate(tick);

  let allTickrate: number;
  if (attackType === 0) {
    allTickrate = tickrate(acc, 3600);
  } else {
    const totalAcc = totalAccuracy(acc, tick);
    allTickrate = powerTickrate(totalAcc, maxTr);
  }

  const time = timeToKill(avgDmg, mob);
  const { minutes: tMin, seconds: tSec } = splitMinSec(time);

  const str0 = `You can ${attackStrings[1]} effectively on **${MOBS[mob].name}${MOBS[mob].emoji}** with a **${WEAPONS[pos].name}${getAllWeaponEmojis(WEAPONS[pos])}**!\n`;
  const str2 = `Average time to kill **${MOBS[mob].name}${MOBS[mob].emoji}**: **${tMin}** min. **${tSec}** sec.\n`;

  let statAdd = 0;
  let newAccuracy = 0;
  const checkNextWeapon = !(pos >= 33 || pos <= 0);

  // Preserves Java v4.1 calculation and emoji selection for exact output parity
  while (newAccuracy < thresh && checkNextWeapon) {
    const statNeeded = stat2 + statAdd;
    const newMinRaw = autoMinRawDamage(statNeeded, WEAPONS[pos - 1].attack, base);
    const newMaxRaw = autoMaxRawDamage(statNeeded, WEAPONS[pos - 1].attack, base);
    const newMaxRawCrit = maxRawCritDamage(newMaxRaw);

    newAccuracy = accuracy(newMaxRawCrit, newMaxRaw, newMinRaw, mob);
    statAdd++;
  }

  if (checkNextWeapon) {
    str1 = `Max. Damage ${attackStrings[0]}: **${toJavaInt(maxDmg)}** ${EMOJIS.slimeLord} Tickrate: **${toJavaInt(allTickrate)} / ${toJavaInt(maxTr)}**\n`;
    str3 = `You need **${statAdd}** stats to ${attackStrings[1]} effectively on **${MOBS[mob].name}${MOBS[mob].emoji}** with a **${WEAPONS[pos - 1].name}${getAllWeaponEmojis(WEAPONS[pos])}**!\n`;
  } else {
    str1 = `Min. Damage ${attackStrings[0]}: **${toJavaInt(minDmg)}** ${EMOJIS.slimeLord} Max. Damage ${attackStrings[0]}: **${toJavaInt(maxDmg)}**\n`;
  }

  return singleEmbed('Weapon Calculation', header + str0 + str1 + str2 + str3);
}

export const weaponCommand: SlashCommand = {
  data: new SlashCommandBuilder()
    .setName('weapon')
    .setDescription('Calculates the weapon needed to train on a certain mob')
    .addIntegerOption((option) =>
      option
        .setName('attacktype')
        .setDescription('enter attacktype')
        .addChoices(
          { name: 'Afk Train (Auto)', value: 0 },
          { name: 'Power Train (Melee)', value: 1 },
          { name: 'Power Train (Distance)', value: 2 },
          { name: 'Power Train (Magic)', value: 3 },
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
    await sendBotReply(interaction, buildWeaponReply(attackType, mob, base, stat, buff));
  },
};
