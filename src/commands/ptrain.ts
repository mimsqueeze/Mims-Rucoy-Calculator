import { SlashCommandBuilder } from 'discord.js';
import { EMOJIS } from '../config/constants.js';
import { MOBS } from '../data/mobs.js';
import {
  accuracy,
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
  timeToKill,
  totalAccuracy,
} from '../core/formulas.js';
import { splitMinSec, toJavaInt } from '../core/format.js';
import { BotReply, SlashCommand, sendBotReply, singleEmbed } from './types.js';

const PTRAIN_SKIPPED_INDICES = new Set([13, 19, 20, 22, 24, 25, 26, 29, 31, 33, 36, 37]);

export function buildPtrainReply(
  classType: number,
  base: number,
  stat: number,
  buff = 0,
  weaponAtk = 5,
  tick = 4,
): BotReply {
  let str1 = '';
  let str2 = '';
  let str3 = '';
  let str4 = '';
  let classEmoji = '';

  const stat1 = stat + buff;
  let minRaw: number;
  let maxRaw: number;

  if (classType === 2) {
    minRaw = specialMagicMinRawDamage(stat1, weaponAtk, base);
    maxRaw = specialMagicMaxRawDamage(stat1, weaponAtk, base);
    classEmoji = 'Magic :fire:';
  } else {
    minRaw = specialMeldistMinRawDamage(stat1, weaponAtk, base);
    maxRaw = specialMeldistMaxRawDamage(stat1, weaponAtk, base);
    if (classType === 0) {
      classEmoji = 'Melee :crossed_swords:';
    } else {
      classEmoji = 'Distance :bow_and_arrow:';
    }
  }

  const header = `Base: **${base}** ${EMOJIS.slimeLord} Stat: **${stat}** ${EMOJIS.slimeLord} Buffs: **+${buff}** ${EMOJIS.slimeLord} Weapon: **${weaponAtk} Atk ** ${EMOJIS.slimeLord} Tick: **${tick}**\n`;

  const maxRawCrit = maxRawCritDamage(maxRaw);
  let acc = 0;
  let pos = 0;
  const thresh = threshold(tick);

  for (let x = MOBS.length - 1; x >= 0; x--) {
    if (PTRAIN_SKIPPED_INDICES.has(x) || x >= 39) {
      continue;
    }
    acc = accuracy(maxRawCrit, maxRaw, minRaw, x);
    if (acc >= thresh) {
      pos = x;
      break;
    }
  }

  const minDmg = minDamage(minRaw, pos);
  const maxDmg = maxDamage(maxRaw, pos);
  const maxCritDmg = maxCritDamage(maxRawCrit, pos);
  const avgDmg = averageDamage(acc, maxDmg, minDmg, maxCritDmg);
  const totalAcc = totalAccuracy(acc, tick);
  const maxTr = maxTickrate(tick);
  const powerTr = powerTickrate(totalAcc, maxTr);
  const time = timeToKill(avgDmg, pos);
  const { minutes: tMin, seconds: tSec } = splitMinSec(time);

  const str0 = `You can power train ** ${classEmoji}** on  **${MOBS[pos].name}${MOBS[pos].emoji}**!\n`;

  let statAdd = 0;
  let checked = false;
  let alrDealDamage = false;
  let dealDamage = false;
  let newAccuracy = 0;
  let newPos = pos + 1;

  while (true) {
    if (PTRAIN_SKIPPED_INDICES.has(newPos)) {
      newPos++;
    } else if (newPos >= 38) {
      newPos = 38;
      break;
    } else {
      break;
    }
  }

  const checkNextMob = pos !== 38;

  while (newAccuracy < thresh && checkNextMob) {
    const statNeeded = stat1 + statAdd;
    let newMinRaw: number;
    let newMaxRaw: number;

    if (classType === 2) {
      newMinRaw = specialMagicMinRawDamage(statNeeded, weaponAtk, base);
      newMaxRaw = specialMagicMaxRawDamage(statNeeded, weaponAtk, base);
    } else {
      newMinRaw = specialMeldistMinRawDamage(statNeeded, weaponAtk, base);
      newMaxRaw = specialMeldistMaxRawDamage(statNeeded, weaponAtk, base);
    }

    const newMaxRawCrit = maxRawCritDamage(newMaxRaw);
    const newMaxDmg = maxDamage(newMaxRaw, newPos);
    newAccuracy = accuracy(newMaxRawCrit, newMaxRaw, newMinRaw, newPos);

    if (newMaxDmg >= 1 && !checked) {
      str4 = `You can deal **${toJavaInt(newMaxDmg)}** max damage to **${MOBS[newPos].name}${MOBS[newPos].emoji}**!`;
      alrDealDamage = true;
    } else if (newMaxDmg > 1 && !alrDealDamage && !dealDamage) {
      str4 = `You can deal **${toJavaInt(newMaxDmg)}** max damage to **${MOBS[newPos].name}${MOBS[newPos].emoji}** in **${statAdd}** stats!`;
      dealDamage = true;
    }

    checked = true;
    statAdd++;
  }

  if (checkNextMob) {
    str1 = `Max. Damage: **${toJavaInt(maxDmg)}** ${EMOJIS.slimeLord} Tickrate: **${toJavaInt(powerTr)} / ${toJavaInt(maxTr)}**\n`;
    str2 = `Average time to kill **${MOBS[pos].name}${MOBS[pos].emoji}**: **${tMin}** min. **${tSec}** sec.\n`;
    str3 = `You need **${statAdd}** stats to power train effectively on **${MOBS[newPos].name}${MOBS[newPos].emoji}**!\n`;
  } else {
    str1 = `Min. Damage (Auto): **${toJavaInt(minDmg)}** ${EMOJIS.slimeLord} Max. Damage (Auto): **${toJavaInt(maxDmg)}**\n`;
    str2 = `Average time to kill **${MOBS[pos].name}${MOBS[pos].emoji}**: **${tMin}** min. **${tSec}** sec.\n`;
  }

  return singleEmbed('Power Training Calculation', header + str0 + str1 + str2 + str3 + str4);
}

export const ptrainCommand: SlashCommand = {
  data: new SlashCommandBuilder()
    .setName('ptrain')
    .setDescription('Calculates the mob that you can power train effectively on')
    .addIntegerOption((option) =>
      option
        .setName('class')
        .setDescription('enter class')
        .addChoices(
          { name: 'Melee', value: 0 },
          { name: 'Distance', value: 1 },
          { name: 'Magic', value: 2 },
        )
        .setRequired(true),
    )
    .addIntegerOption((option) =>
      option
        .setName('base')
        .setDescription('enter base level')
        .setMinValue(1)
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
    )
    .addIntegerOption((option) =>
      option
        .setName('weaponatk')
        .setDescription('enter weapon attack')
        .setMinValue(4)
        .setMaxValue(100)
        .setRequired(false),
    )
    .addIntegerOption((option) =>
      option
        .setName('tick')
        .setDescription('enter ticks per second')
        .setMinValue(3)
        .setMaxValue(14)
        .setRequired(false),
    ),
  async execute(interaction) {
    const classType = interaction.options.getInteger('class', true);
    const base = interaction.options.getInteger('base', true);
    const stat = interaction.options.getInteger('stat', true);
    const buff = interaction.options.getInteger('buff') ?? 0;
    const weaponAtk = interaction.options.getInteger('weaponatk') ?? 5;
    const tick = interaction.options.getInteger('tick') ?? 4;
    await sendBotReply(interaction, buildPtrainReply(classType, base, stat, buff, weaponAtk, tick));
  },
};
