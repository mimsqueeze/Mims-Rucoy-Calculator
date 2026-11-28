import { SlashCommandBuilder } from 'discord.js';
import { EMOJIS } from '../config/constants.js';
import { MOBS } from '../data/mobs.js';
import {
  autoMaxRawDamage,
  autoMinRawDamage,
  consistency,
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

export function buildOneshotReply(
  attackType: number,
  mob: number,
  base: number,
  stat: number,
  buff: number,
  weaponAtk: number,
  desiredConsistency = 80,
): BotReply {
  let header: string;
  if (stat >= 5) {
    header = `Base: **${base}** ${EMOJIS.slimeLord} Stat: **${stat}** ${EMOJIS.slimeLord} Buffs: **+${buff}** ${EMOJIS.slimeLord} Weapon: **${weaponAtk} Atk** ${EMOJIS.slimeLord} Consistency: **${toJavaInt(desiredConsistency)}%** \n`;
  } else {
    header = `Base: **${base}** ${EMOJIS.slimeLord} Weapon: **${weaponAtk} Atk** ${EMOJIS.slimeLord} Consistency: **${toJavaInt(desiredConsistency)}%** \n`;
  }

  const mobInfo = `Mob: **${MOBS[mob].name}${MOBS[mob].emoji}** Health: **${MOBS[mob].health}**\n`;
  let str0 = '';
  let str1 = '';
  let str2 = '';
  let str3 = '';
  let currentConsistency = 0;

  let attackStrings: [string, string];
  if (attackType === 0) {
    attackStrings = ['(Auto)', '**Auto Attack**'];
  } else if (attackType === 1) {
    attackStrings = ['(Special :crossed_swords:)', '**Melee Special :crossed_swords:**'];
  } else if (attackType === 2) {
    attackStrings = ['(Special :bow_and_arrow:)', '**Distance Special :bow_and_arrow:**'];
  } else {
    attackStrings = ['(Special :fire:)', '**Magic Special :fire:**'];
  }

  if (stat >= 5) {
    const stat1 = stat + buff;
    let minRaw: number;
    let maxRaw: number;

    if (attackType === 0) {
      minRaw = autoMinRawDamage(stat1, weaponAtk, base);
      maxRaw = autoMaxRawDamage(stat1, weaponAtk, base);
    } else if (attackType === 3) {
      minRaw = specialMagicMinRawDamage(stat1, weaponAtk, base);
      maxRaw = specialMagicMaxRawDamage(stat1, weaponAtk, base);
    } else {
      minRaw = specialMeldistMinRawDamage(stat1, weaponAtk, base);
      maxRaw = specialMeldistMaxRawDamage(stat1, weaponAtk, base);
    }
    const maxRawCrit = maxRawCritDamage(maxRaw);

    currentConsistency = consistency(maxRawCrit, maxRaw, minRaw, mob);
    if (currentConsistency > 0) {
      str0 = `You **can** already one-shot a **${MOBS[mob].name}${MOBS[mob].emoji}** with ${attackStrings[1]} at **${toJavaInt(currentConsistency * 100)}%** consistency!\n`;
    } else {
      str0 = `You **cannot** one-shot a **${MOBS[mob].name}${MOBS[mob].emoji}** with ${attackStrings[1]} yet!\n`;
    }

    const minDmg = minDamage(minRaw, mob);
    const maxDmg = maxDamage(maxRaw, mob);
    const maxCritDmg = maxCritDamage(maxRawCrit, mob);

    const normAcc = normalAccuracy(maxRaw, minRaw, mob);
    const cAcc = critAccuracy(maxRawCrit, maxRaw, mob);

    if (normAcc === 1.0) {
      str1 = `Min. Damage ${attackStrings[0]}: **${toJavaInt(minDmg)}** ${EMOJIS.slimeLord} Max. Damage ${attackStrings[0]}: **${toJavaInt(maxDmg)}**\n`;
    } else if (normAcc > 0) {
      str1 = `Max. Damage ${attackStrings[0]}: **${toJavaInt(maxDmg)}**\n`;
    } else {
      str1 = "You aren't strong enough to deal normal damage to this mob!\n";
    }

    if (cAcc > 0) {
      str2 = `Maximum Critical Damage ${attackStrings[0]}: **${toJavaInt(maxCritDmg)}**\n`;
    } else {
      str2 = "You aren't strong enough to deal critical damage to this mob!\n";
    }
  }

  let statNeeded = 5;
  let statFound = false;
  if (currentConsistency * 100 < desiredConsistency) {
    while (!statFound && statNeeded < 1000) {
      let newMinRaw: number;
      let newMaxRaw: number;
      if (attackType === 0) {
        newMinRaw = autoMinRawDamage(statNeeded, weaponAtk, base);
        newMaxRaw = autoMaxRawDamage(statNeeded, weaponAtk, base);
      } else if (attackType === 3) {
        newMinRaw = specialMagicMinRawDamage(statNeeded, weaponAtk, base);
        newMaxRaw = specialMagicMaxRawDamage(statNeeded, weaponAtk, base);
      } else {
        newMinRaw = specialMeldistMinRawDamage(statNeeded, weaponAtk, base);
        newMaxRaw = specialMeldistMaxRawDamage(statNeeded, weaponAtk, base);
      }
      const newMaxRawCrit = maxRawCritDamage(newMaxRaw);

      if (consistency(newMaxRawCrit, newMaxRaw, newMinRaw, mob) * 100 >= desiredConsistency) {
        statFound = true;
      } else {
        statNeeded++;
      }
    }

    if (!statFound) {
      str3 = `We could not find the necessary stat level for you to one-shot a **${MOBS[mob].name}${MOBS[mob].emoji}** because it is too high!\n`;
    } else {
      str3 = `You need stat **level ${statNeeded}** to one-shot a **${MOBS[mob].name}${MOBS[mob].emoji}** with **${toJavaInt(desiredConsistency)}%** consistency\n`;
    }
  }

  return singleEmbed(
    `${attackStrings[1]} One-shot Calculation`,
    header + mobInfo + str0 + str1 + str2 + str3,
  );
}

export const oneshotCommand: SlashCommand = {
  data: new SlashCommandBuilder()
    .setName('oneshot')
    .setDescription('Calculates the stat needed to one-shot a certain mob')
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
        .setName('base')
        .setDescription('enter base level')
        .setMinValue(0)
        .setMaxValue(1000)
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
        .setName('stat')
        .setDescription('enter stat level')
        .setMinValue(5)
        .setMaxValue(1000)
        .setRequired(false),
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
        .setName('consistency')
        .setDescription('enter desired percentage % chance to one-shot')
        .setMinValue(1)
        .setMaxValue(100)
        .setRequired(false),
    ),
  async execute(interaction) {
    const attackType = interaction.options.getInteger('attacktype', true);
    const mob = interaction.options.getInteger('mob', true);
    const base = interaction.options.getInteger('base', true);
    const stat = interaction.options.getInteger('stat') ?? 0;
    const buff = interaction.options.getInteger('buff') ?? 0;
    const weaponAtk = interaction.options.getInteger('weaponatk', true);
    const desiredConsistency = interaction.options.getInteger('consistency') ?? 80;
    await sendBotReply(
      interaction,
      buildOneshotReply(attackType, mob, base, stat, buff, weaponAtk, desiredConsistency),
    );
  },
};
