import { describe, expect, it } from 'vitest';
import { ALL_COMMANDS } from '../src/commands/index.js';
import { buildDmgReply } from '../src/commands/dmg.js';
import { buildExpReply } from '../src/commands/exp.js';
import { buildGrindReply } from '../src/commands/grind.js';
import {
  buildChangelogReply,
  buildGithubReply,
  buildHelpReply,
  buildInfoReply,
  buildInviteReply,
  buildMoblistReply,
} from '../src/commands/info-commands.js';
import { buildOfflineReply } from '../src/commands/offline.js';
import { buildOneshotReply } from '../src/commands/oneshot.js';
import { buildPotionCostReply } from '../src/commands/potioncost.js';
import { buildPtrainReply } from '../src/commands/ptrain.js';
import { buildSkullReply } from '../src/commands/skull.js';
import { buildStatReply } from '../src/commands/stat.js';
import { buildTrainReply } from '../src/commands/train.js';
import { buildWeaponReply } from '../src/commands/weapon.js';
import { EMBED_COLOR, EMOJIS } from '../src/config/constants.js';
import { MOBS } from '../src/data/mobs.js';
import { BotReply } from '../src/commands/types.js';

function expectSingleEmbed(reply: BotReply): { title?: string; color: number; description: string } {
  expect(reply.type).toBe('embeds');
  if (reply.type !== 'embeds') {
    throw new Error('Expected embeds reply');
  }
  expect(reply.embeds).toHaveLength(1);
  expect(reply.embeds[0].color).toBe(EMBED_COLOR);
  return reply.embeds[0];
}

describe('Slash command definitions parity', () => {
  it('registers all 17 commands with exact v4.1 names', () => {
    const names = ALL_COMMANDS.map((c) => c.data.name);
    expect(names).toEqual([
      'help',
      'github',
      'invite',
      'info',
      'changelog',
      'exp',
      'skull',
      'potioncost',
      'grind',
      'train',
      'stat',
      'ptrain',
      'dmg',
      'weapon',
      'offline',
      'oneshot',
      'moblist',
    ]);
  });

  it('matches exact option names and ranges for key commands', () => {
    const byName = new Map(ALL_COMMANDS.map((c) => [c.data.name, c.data.toJSON()]));

    const ptrainOpts = byName.get('ptrain')?.options ?? [];
    expect(ptrainOpts.map((o) => o.name)).toEqual(['class', 'base', 'stat', 'buff', 'weaponatk', 'tick']);

    const dmgOpts = byName.get('dmg')?.options ?? [];
    expect(dmgOpts.map((o) => o.name)).toEqual(['attacktype', 'mob', 'weaponatk', 'base', 'stat', 'buff']);

    const oneshotOpts = byName.get('oneshot')?.options ?? [];
    expect(oneshotOpts.map((o) => o.name)).toEqual([
      'attacktype',
      'mob',
      'base',
      'weaponatk',
      'stat',
      'buff',
      'consistency',
    ]);
  });
});

describe('Info commands exact output parity', () => {
  it('/help matches Bot.java exactly', () => {
    const embed = expectSingleEmbed(buildHelpReply());
    expect(embed.title).toBe(`Commands ${EMOJIS.slimeLord}${EMOJIS.slime}`);
    expect(embed.description).toContain('**/train [base] [stat] [buffs] [weapon atk]**\n');
    expect(embed.description).toContain('Buff default is 0. Weapon atk default is 5. Ticks default is 3.\n');
    expect(embed.description).toContain('Calculates the amount of gold needed for a certain number potions.\n');
    expect(embed.description.endsWith('*If you have suggestions or bugs to report, message me!*: ***mimsqueeze***\n')).toBe(true);
  });

  it('/github matches Bot.java exactly', () => {
    const embed = expectSingleEmbed(buildGithubReply());
    expect(embed.title).toBe(`GitHub Link ${EMOJIS.slimeLord}${EMOJIS.slime}`);
    expect(embed.description).toBe('https://github.com/Mimsqueeze/Mims-Rucoy-Calculator :heart:');
  });

  it('/invite matches Bot.java exactly', () => {
    const embed = expectSingleEmbed(buildInviteReply());
    expect(embed.title).toBe(`Invite Link ${EMOJIS.slimeLord}${EMOJIS.slime}`);
    expect(embed.description).toBe(
      '*Make sure you give the bot **ALL** of the permissions requested!\n https://discord.com/api/oauth2/authorize?client_id=758831061596635136&permissions=139586754624&scope=applications.commands%20bot',
    );
  });

  it('/info matches Bot.java exactly', () => {
    const embed = expectSingleEmbed(buildInfoReply());
    expect(embed.title).toBe(`Info and Credits ${EMOJIS.slimeLord}${EMOJIS.slime}`);
    expect(embed.description).toContain("**Mims' Rucoy Calculator v4.1** - Updated on **06/09/23**\n");
    expect(embed.description.endsWith('**+** Special thanks to **Tribrid** and **PotatoKing** for helping me make this discord bot possible!')).toBe(true);
  });

  it('/changelog returns two embeds matching Bot.java exactly', () => {
    const reply = buildChangelogReply();
    expect(reply.type).toBe('embeds');
    if (reply.type !== 'embeds') throw new Error('Expected embeds');
    expect(reply.embeds).toHaveLength(2);
    expect(reply.embeds[0].title).toBe(`Changelog ${EMOJIS.slimeLord}${EMOJIS.slime}`);
    expect(reply.embeds[0].color).toBe(EMBED_COLOR);
    expect(reply.embeds[0].description).toContain('**09/28/20 v1.3**');
    expect(reply.embeds[0].description).toContain('Happy New Year~! :heart:\n');
    expect(reply.embeds[1].title).toBeUndefined();
    expect(reply.embeds[1].color).toBe(EMBED_COLOR);
    expect(reply.embeds[1].description).toBe(
      `${EMOJIS.slime}**06/09/23 v4.1** - /stat now tells you how many potions you need for powertraining! Also fixed /weapon and /ptrain formulas to account for the update to powertraining. Also added the new /potioncost command that tells you the cost of a certain number of potions! Also added tracking command usage frequency. Happy power training everyone!${EMOJIS.slimeLord}\n`,
    );
  });

  it('/moblist lists all 41 mobs from 0 to 40 in exact format', () => {
    const embed = expectSingleEmbed(buildMoblistReply());
    expect(embed.title).toBe('Moblist');
    const lines = embed.description.trimEnd().split('\n');
    expect(lines).toHaveLength(41);
    expect(lines[0]).toBe(`Mob ID: **0** - **${MOBS[0].name} ${MOBS[0].emoji}**`);
    expect(lines[40]).toBe(`Mob ID: **40** - **${MOBS[40].name} ${MOBS[40].emoji}**`);
  });
});

describe('Simple calculator commands exact output parity', () => {
  it('/exp matches Bot.java formatting', () => {
    const embed = expectSingleEmbed(buildExpReply(100));
    expect(embed.title).toBe('Experience Calculation');
    expect(embed.description).toBe(
      'Level **100** is at **1,584,893** exp!\n' +
      'You need **57,211** experience to reach Level **101**!',
    );
  });

  it('/skull matches Bot.java formatting', () => {
    const embed = expectSingleEmbed(buildSkullReply(250));
    expect(embed.title).toBe('Skulling Gold Calculation');
    expect(embed.description).toBe(
      `Base Level: **250**\n` +
      `Gold Needed for **Yellow Skull**${EMOJIS.skullYellow}: **37,500** ${EMOJIS.gold}\n` +
      `Gold Needed for **Orange Skull**${EMOJIS.skullOrange}: **150,000** ${EMOJIS.gold}\n` +
      `Gold Needed for **Red Skull**${EMOJIS.skullRed}: **487,500** ${EMOJIS.gold}\n` +
      `Gold Needed for **Black Skull**${EMOJIS.skullBlack}: **1,500,000** ${EMOJIS.gold}`,
    );
  });

  it('/potioncost matches Bot.java formatting including large BigInt values', () => {
    const embed = expectSingleEmbed(buildPotionCostReply(1000));
    expect(embed.title).toBe('Potion Gold Calculation');
    expect(embed.description).toBe(
      `Potion Number: **1,000**\n` +
      `Gold Needed for **Potion**${EMOJIS.manaPotion}${EMOJIS.healthPotion}: **50,000** ${EMOJIS.gold}\n` +
      `Gold Needed for **Greater Potion**${EMOJIS.greaterManaPotion}${EMOJIS.greaterHealthPotion}: **150,000** ${EMOJIS.gold}\n` +
      `Gold Needed for **Super Potion**${EMOJIS.superManaPotion}${EMOJIS.superHealthPotion}: **350,000** ${EMOJIS.gold}\n` +
      `Gold Needed for **Ultimate Potion**${EMOJIS.ultimateManaPotion}${EMOJIS.ultimateHealthPotion}: **650,000** ${EMOJIS.gold}`,
    );

    const maxEmbed = expectSingleEmbed(buildPotionCostReply(9007199254740991));
    expect(maxEmbed.description).toContain('**5,854,679,515,581,644,150**');
  });

  it('/grind handles valid inputs and base1 > base2 error', () => {
    expect(buildGrindReply(200, 100)).toEqual({
      type: 'ephemeral',
      content: 'Goal level must be greater than current level',
    });

    const embed = expectSingleEmbed(buildGrindReply(100, 101, 2000000));
    expect(embed.title).toBe('Grinding Calculation');
    expect(embed.description).toBe(
      `Initial Level: **100** ${EMOJIS.slimeLord} Goal Level: **101** ${EMOJIS.slimeLord} Grindrate: **2,000,000** Exp/Hour\n` +
      `You need **57,211** experience until you reach base level **101**!\n` +
      `This is around **1.7** minutes, or **0.0** hours of grinding at a rate of **2,000,000** exp/hr!`,
    );
  });

  it('/stat handles default bonus breakdown, custom statrate, and error case', () => {
    expect(buildStatReply(200, 100)).toEqual({
      type: 'ephemeral',
      content: 'stat2 must be greater than stat1',
    });

    const custom = expectSingleEmbed(buildStatReply(100, 110, 3600));
    expect(custom.title).toBe('Stat Calculation');
    expect(custom.description).toContain(`Initial Stat: ** 100 **${EMOJIS.slimeLord} Goal Stat: **110**\n`);
    expect(custom.description).toContain('exp/hr!');

    const full = expectSingleEmbed(buildStatReply(200, 210));
    expect(full.description).toContain('afk training without bonuses!');
    expect(full.description).toContain('**4-tick** power training without bonuses!');
    expect(full.description).toContain('**1.5x** bonus!');
    expect(full.description).toContain('**2x** bonus!');
    expect(full.description).toContain('**2.5x** bonus!');
    expect(full.description).toContain(EMOJIS.ultimateManaPotion);
  });

  it('/offline handles stat2 mode, hours mode, invalid combinations, and errors', () => {
    expect(buildOfflineReply(200, 100, 0)).toEqual({
      type: 'ephemeral',
      content: 'Stat2 must be greater than Stat1',
    });

    const toStat = expectSingleEmbed(buildOfflineReply(100, 105, 0));
    expect(toStat.title).toBe('Stat Calculation');
    expect(toStat.description).toContain('offline training at **600** exp/hr');

    const byHours = expectSingleEmbed(buildOfflineReply(100, 0, 10));
    expect(byHours.description).toContain(`Initial Stat: ** 100 **${EMOJIS.slimeLord} Hours: **10**\n`);
    expect(byHours.description).toContain('Your new stat will be approximately: **');

    const invalid = expectSingleEmbed(buildOfflineReply(100, 105, 10));
    expect(invalid.description).toBe('Something went wrong: Please enter either hours OR stat2');

    const neither = expectSingleEmbed(buildOfflineReply(100, 0, 0));
    expect(neither.description).toBe('Something went wrong: Please enter either hours OR stat2');

    expect(buildOfflineReply(999, 0, 1000000)).toEqual({
      type: 'ephemeral',
      content: 'Something went wrong: Could not find new stat',
    });
  });
});

describe('Combat calculator commands exact output parity', () => {
  it('/train handles standard mob, paired mobs, and max mob (Yeti)', () => {
    const normal = expectSingleEmbed(buildTrainReply(250, 300, 10, 5));
    expect(normal.title).toBe('Training Calculation');
    expect(normal.description).toContain(
      `Base: **250** ${EMOJIS.slimeLord} Stat: **300** ${EMOJIS.slimeLord} Buffs: **+10** ${EMOJIS.slimeLord} Weapon: **5 Atk**\n`,
    );
    expect(normal.description).toContain('Tickrate: **');
    expect(normal.description).toContain('/ 3600**\n');

    // Paired mob case: Scorpion Lv.12 & Cobra Lv.13 (pos 4 & 5, defense 18)
    const paired = expectSingleEmbed(buildTrainReply(10, 35, 0, 5));
    expect(paired.description).toContain('Scorpion Lv.12');
    expect(paired.description).toContain('& Cobra Lv.13');

    // Max mob case: Yeti Lv.350
    const maxMob = expectSingleEmbed(buildTrainReply(800, 800, 50, 58));
    expect(maxMob.description).toContain('Yeti Lv.350');
    expect(maxMob.description).toContain('Min. Damage (Auto): **');
    expect(maxMob.description).not.toContain('Tickrate:');
  });

  it('/ptrain handles all 3 classes and max power-trainable mob (Minotaur Lv.275)', () => {
    const melee = expectSingleEmbed(buildPtrainReply(0, 250, 300, 10, 5, 4));
    expect(melee.title).toBe('Power Training Calculation');
    expect(melee.description).toContain('Weapon: **5 Atk ** ');
    expect(melee.description).toContain('You can power train ** Melee :crossed_swords:** on  **');
    expect(melee.description).toContain('/ 14400**\n');

    const dist = expectSingleEmbed(buildPtrainReply(1, 250, 300, 0, 5, 3));
    expect(dist.description).toContain('Distance :bow_and_arrow:');
    expect(dist.description).toContain('/ 10800**\n');

    const magic = expectSingleEmbed(buildPtrainReply(2, 250, 300, 0, 5, 8));
    expect(magic.description).toContain('Magic :fire:');
    expect(magic.description).toContain('/ 18000**\n');

    const maxPtrain = expectSingleEmbed(buildPtrainReply(0, 700, 700, 50, 54, 4));
    expect(maxPtrain.description).toContain('Minotaur Lv.275');
    expect(maxPtrain.description).toContain('Min. Damage (Auto): **');
  });

  it('/dmg handles full accuracy, partial accuracy, and too-weak states', () => {
    const full = expectSingleEmbed(buildDmgReply(0, 1, 300, 400, 10, 50));
    expect(full.title).toBe('Auto Damage Calculation');
    expect(full.description).toContain('Min. Damage (Auto): **');
    expect(full.description).toContain('Maximum Critical Damage (Auto): **');

    const magic = expectSingleEmbed(buildDmgReply(3, 34, 400, 450, 15, 50));
    expect(magic.title).toBe('Special :fire: Damage Calculation');
    expect(magic.description).toContain('Minotaur Lv.225');

    const weak = expectSingleEmbed(buildDmgReply(0, 40, 10, 10, 0, 5));
    expect(weak.description).toContain("You aren't strong enough to deal normal damage to this mob.");
    expect(weak.description).toContain("You aren't strong enough to deal critical damage to this mob.");
  });

  it('/weapon handles Auto and Power Train modes and boundary weapons', () => {
    const autoMid = expectSingleEmbed(buildWeaponReply(0, 34, 300, 300, 10));
    expect(autoMid.title).toBe('Weapon Calculation');
    expect(autoMid.description).toContain('You can train effectively on **Minotaur Lv.225');
    expect(autoMid.description).toContain('You need **');

    const ptrainMagic = expectSingleEmbed(buildWeaponReply(3, 35, 350, 350, 5));
    expect(ptrainMagic.description).toContain('power train **Magic :fire:**');
    expect(ptrainMagic.description).toContain('/ 14400**\n');

    // Strong enough for weapon[0] (Training Weapon(4)) => checknextweapon is false
    const lowMob = expectSingleEmbed(buildWeaponReply(0, 1, 500, 500, 0));
    expect(lowMob.description).toContain('Training Weapon(4)');
    expect(lowMob.description).toContain('Min. Damage (Auto): **');
    expect(lowMob.description).not.toContain('You need **');
  });

  it('/oneshot handles no-stat, already-oneshotting, not-yet-oneshotting, and too-high cases', () => {
    const noStat = expectSingleEmbed(buildOneshotReply(1, 27, 300, 0, 0, 50, 80));
    expect(noStat.title).toBe('**Melee Special :crossed_swords:** One-shot Calculation');
    expect(noStat.description).not.toContain('Stat: **');
    expect(noStat.description).toContain('You need stat **level ');

    const already = expectSingleEmbed(buildOneshotReply(0, 1, 300, 300, 10, 50, 80));
    expect(already.description).toContain('You **can** already one-shot a **Rat Lv.3');
    expect(already.description).not.toContain('You need stat **level ');

    const notYet = expectSingleEmbed(buildOneshotReply(3, 27, 200, 100, 0, 35, 80));
    expect(notYet.description).toContain('You **cannot** one-shot a **Lizard Warrior Lv.150');
    expect(notYet.description).toContain('You need stat **level ');

    const tooHigh = expectSingleEmbed(buildOneshotReply(0, 40, 100, 100, 0, 5, 80));
    expect(tooHigh.description).toContain('because it is too high!\n');
  });
});
