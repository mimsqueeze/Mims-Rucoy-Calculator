import { SlashCommandBuilder } from 'discord.js';
import { EMOJIS } from '../config/constants.js';
import { MOBS } from '../data/mobs.js';
import {
  accuracy,
  autoMaxRawDamage,
  autoMinRawDamage,
  averageDamage,
  maxCritDamage,
  maxDamage,
  maxRawCritDamage,
  minDamage,
  tickrate,
  timeToKill,
} from '../core/formulas.js';
import { splitMinSec, toJavaInt } from '../core/format.js';
import { BotReply, SlashCommand, sendBotReply, singleEmbed } from './types.js';

export function buildTrainReply(
  base: number,
  stat: number,
  buff = 0,
  weaponAtk = 5,
): BotReply {
  const header = `Base: **${base}** ${EMOJIS.slimeLord} Stat: **${stat}** ${EMOJIS.slimeLord} Buffs: **+${buff}** ${EMOJIS.slimeLord} Weapon: **${weaponAtk} Atk**\n`;
  let str0 = '';
  let str1 = '';
  let str2 = '';
  let str3 = '';
  let str4 = '';
  let str5 = '';

  const stat1 = stat + buff;
  const minRaw = autoMinRawDamage(stat1, weaponAtk, base);
  const maxRaw = autoMaxRawDamage(stat1, weaponAtk, base);
  const maxRawCrit = maxRawCritDamage(maxRaw);
  let acc = 0;

  let pos = 0;
  for (let x = MOBS.length - 1; x >= 0; x--) {
    if (x === 26 || x === 31) {
      continue;
    }
    acc = accuracy(maxRawCrit, maxRaw, minRaw, x);
    if (acc >= 0.1749) {
      pos = x;
      break;
    }
  }

  const minDmg = minDamage(minRaw, pos);
  const maxDmg = maxDamage(maxRaw, pos);
  const maxCritDmg = maxCritDamage(maxRawCrit, pos);
  const avgDmg = averageDamage(acc, maxDmg, minDmg, maxCritDmg);
  const tr = tickrate(acc, 3600);

  let oneMob = true;
  let checkNextMob = true;
  let newPos = pos + 1;
  if (pos === 5 || pos === 20 || pos === 22 || pos === 28 || pos === 30) {
    pos--;
    oneMob = false;
  }
  if (newPos > 40) {
    checkNextMob = false;
  }
  if (newPos === 26 || newPos === 31) {
    newPos++;
  }

  const time = timeToKill(avgDmg, pos);
  const { minutes: tMin, seconds: tSec } = splitMinSec(time);

  str0 = `You can train effectively on **${MOBS[pos].name}${MOBS[pos].emoji}**!\n`;
  if (!oneMob) {
    const time2 = timeToKill(avgDmg, pos + 1);
    const { minutes: t2Min, seconds: t2Sec } = splitMinSec(time2);
    str0 = `You can train effectively on **${MOBS[pos].name}${MOBS[pos].emoji} & ${MOBS[pos + 1].name}${MOBS[pos + 1].emoji}**!\n`;
    str3 = `Average time to kill **${MOBS[pos + 1].name}${MOBS[pos + 1].emoji}**: **${t2Min}** min. **${t2Sec}** sec.\n`;
  }

  let statAdd = 0;
  let checked = false;
  let alrDealDamage = false;
  let dealDamage = false;
  let newAccuracy = 0;

  while (newAccuracy < 0.1749 && checkNextMob) {
    const statNeeded = stat1 + statAdd;
    const newMinRaw = autoMinRawDamage(statNeeded, weaponAtk, base);
    const newMaxRaw = autoMaxRawDamage(statNeeded, weaponAtk, base);
    const newMaxRawCrit = maxRawCritDamage(newMaxRaw);

    const newMaxDmg = maxDamage(newMaxRaw, newPos);
    newAccuracy = accuracy(newMaxRawCrit, newMaxRaw, newMinRaw, newPos);

    if (newMaxDmg >= 1 && !checked) {
      str5 = `You can deal **${toJavaInt(newMaxDmg)}** max damage to **${MOBS[newPos].name}${MOBS[newPos].emoji}**!`;
      alrDealDamage = true;
    } else if (newMaxDmg > 1 && !alrDealDamage && !dealDamage) {
      str5 = `You can deal **${toJavaInt(newMaxDmg)}** max damage to **${MOBS[newPos].name}${MOBS[newPos].emoji}** in **${statAdd}** stats!`;
      dealDamage = true;
    }

    checked = true;
    statAdd++;
  }

  if (checkNextMob) {
    str1 = `Max. Damage: **${toJavaInt(maxDmg)}** ${EMOJIS.slimeLord} Tickrate: **${toJavaInt(tr)} / 3600**\n`;
    str2 = `Average time to kill **${MOBS[pos].name}${MOBS[pos].emoji}**: **${tMin}** min. **${tSec}** sec.\n`;
    str4 = `You need **${statAdd}** stats to train effectively on **${MOBS[newPos].name}${MOBS[newPos].emoji}**!\n`;
  } else {
    str1 = `Min. Damage (Auto): **${toJavaInt(minDmg)}** ${EMOJIS.slimeLord} Max. Damage (Auto): **${toJavaInt(maxDmg)}**\n`;
    str2 = `Average time to kill **${MOBS[pos].name}${MOBS[pos].emoji}**: **${tMin}** min. **${tSec}** sec.\n`;
  }

  return singleEmbed('Training Calculation', header + str0 + str1 + str2 + str3 + str4 + str5);
}

export const trainCommand: SlashCommand = {
  data: new SlashCommandBuilder()
    .setName('train')
    .setDescription('Calculates the mob that you can train effectively on')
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
        .setDescription('weapon attack')
        .setMinValue(4)
        .setMaxValue(100)
        .setRequired(false),
    ),
  async execute(interaction) {
    const base = interaction.options.getInteger('base', true);
    const stat = interaction.options.getInteger('stat', true);
    const buff = interaction.options.getInteger('buff') ?? 0;
    const weaponAtk = interaction.options.getInteger('weaponatk') ?? 5;
    await sendBotReply(interaction, buildTrainReply(base, stat, buff, weaponAtk));
  },
};
