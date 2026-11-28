import { SlashCommandBuilder } from 'discord.js';
import { EMBED_COLOR, EMOJIS } from '../config/constants.js';
import { MOBS } from '../data/mobs.js';
import { BotReply, SlashCommand, sendBotReply, singleEmbed } from './types.js';

export function buildHelpReply(): BotReply {
  const message =
    '**/train [base] [stat] [buffs] [weapon atk]**\n' +
    'Calculates the mob that you can train effectively on.\n' +
    'Buff default is 0. Weapon atk default is 5.\n' +
    '\n' +
    '**/ptrain [class] [base] [stat] [buffs] [weapon atk] [ticks]**\n' +
    'Calculates the mob that you can power-train effectively on.\n' +
    'Buff default is 0. Weapon atk default is 5. Ticks default is 3.\n' +
    '\n' +
    '**/moblist**\n' +
    'Shows the list of mob IDs.\n' +
    '\n' +
    '**/oneshot [attacktype] [mobID] [base] [weaponatk] [stat] [buffs] [consistency]**\n' +
    'Calculates whether you already one-shot a mob, or the stat level needed to one-shot a certain mob.\n' +
    'Buff default is 0. Consistency default is 80%.\n' +
    'Do /moblist for the list of mob IDs.\n' +
    '\n' +
    '**/weapon [attacktype] [mobID] [base] [stat] [buffs]**\n' +
    'Calculates the weapon needed to train on a certain mob.\n' +
    'Buff default is 0. \n' +
    'Do /moblist for the list of mob IDs.\n' +
    '\n' +
    '**/dmg [attacktype] [mobID] [base] [stat] [buffs] [weapon atk]**\n' +
    'Calculates the damage you do to certain mobs.\n' +
    'Do /moblist for the list of mob IDs.\n' +
    '\n' +
    '**/stat [stat1] [stat2] [statrate]**\n' +
    'Calculates the time, amount of experience, and potions needed to reach a certain stat level.\n' +
    'Statrate default is 3600.\n' +
    '\n' +
    '**/offline [stat1] [stat2] [hours]**\n' +
    'Calculates the offline training time needed for stat2, or stat gain from hours of offline training.\n' +
    '\n' +
    '**/exp [base]**\n' +
    'Calculates the experience at a certain base level.\n' +
    '\n' +
    '**/grind [base1] [base2] [grindrate]**\n' +
    'Calculates the time and amount of experience needed to reach a certain base level.\n' +
    'Grindrate default is 2000000.\n' +
    '\n' +
    '**/skull [base]**\n' +
    'Calculates the amount of gold needed to skull for a certain base level.\n' +
    '\n' +
    '**/potioncost [numpotions]**\n' +
    'Calculates the amount of gold needed for a certain number potions.\n' +
    '\n' +
    '**/help**\n' +
    'Displays the command list, but it looks like you already know how to use this!\n' +
    '\n' +
    '**/changelog**\n' +
    'Shows the changelog.\n' +
    '\n' +
    '**/info**\n' +
    'Shows more information about the bot.\n' +
    '\n' +
    '**/invite**\n' +
    'Shows the invite link to add the bot to your server.\n' +
    '*Make sure you give the bot **ALL** of the permissions requested.\n' +
    '\n' +
    '**/github**\n' +
    'Displays the github link containing the source code for the bot!\n' +
    '\n' +
    '\n' +
    '*If you have suggestions or bugs to report, message me!*: ***mimsqueeze***\n';

  return singleEmbed(`Commands ${EMOJIS.slimeLord}${EMOJIS.slime}`, message);
}

export function buildGithubReply(): BotReply {
  return singleEmbed(
    `GitHub Link ${EMOJIS.slimeLord}${EMOJIS.slime}`,
    'https://github.com/Mimsqueeze/Mims-Rucoy-Calculator :heart:',
  );
}

export function buildInviteReply(): BotReply {
  return singleEmbed(
    `Invite Link ${EMOJIS.slimeLord}${EMOJIS.slime}`,
    '*Make sure you give the bot **ALL** of the permissions requested!\n https://discord.com/api/oauth2/authorize?client_id=758831061596635136&permissions=139586754624&scope=applications.commands%20bot',
  );
}

export function buildInfoReply(): BotReply {
  const message =
    "**Mims' Rucoy Calculator v5.0** - Updated on **11/28/26**\n" +
    'Made by **Mims** (ign: Mimsqueeze)\n' +
    '\n' +
    "Heya! :) I'm a Rucoy Calculator with a variety of features/commands such as:\n" +
    `${EMOJIS.slime}/train and /ptrain commands, which tells you the best mob for effective training!\n` +
    `${EMOJIS.slime}/dmg command, which tells you the damage you do to a certain mob!\n` +
    `${EMOJIS.slime}/weapon command, which tells you the best weapon to train with!\n` +
    `${EMOJIS.slime}/oneshot command, which tells you the stat level needed to one-shot a certain mob!\n` +
    `${EMOJIS.slime}/offline command, which tells you the amount of offline training you need to reach the next level\n` +
    `${EMOJIS.slime}+ much more!\n` +
    '*If you have any suggestions, tips, or if there are any bugs, please let me know on discord: **mimsqueeze***\n' +
    '***Also, if you know the formulas for Player damage, Player defense, or PVE Damage, and would like to share them with me, add me! It would be a huge help, and I would really appreciate it!***\n' +
    '\n' +
    '**+** Special thanks to **Tribrid** and **PotatoKing** for helping me make this discord bot possible!';

  return singleEmbed(`Info and Credits ${EMOJIS.slimeLord}${EMOJIS.slime}`, message);
}

export function buildChangelogReply(): BotReply {
  const message =
    `${EMOJIS.slime}**09/28/20 v1.3** - Added **!invite**, **!stat**, and **!changelog** command. Testing out !grind command combining outputs into all one message.\n` +
    `${EMOJIS.slime}**09/29/20 v1.4** - Combined !train and !help command output into one output message.\n` +
    `${EMOJIS.slime}**09/30/20 v1.5** - Changed !dam and !specdam commands to !dmg and !specdmg. Also **Added Ice Mob data** to !train, !dmg, and !specdmg Commands, check them out! :D\n` +
    `${EMOJIS.slime}**10/02/20 v1.6** - Added **!grind** and **!mino** commands, check them out! If there are any bugs, lmk on discord :) - Also working on combining outputs today.\n` +
    `${EMOJIS.slime}**10/03/20 v1.7** - Combined all command outputs into one message, improving bot speed and it looks more clean now lol.\n` +
    `${EMOJIS.slime}**10/11/20 v1.8** - Fixed bug where people entered invalid numbers, causing the program to crash.\n` +
    `${EMOJIS.slime}**11/07/20 v1.9** - Fixed yet another crashing bug (Hopefully it goes down less now)! And applied the bot for varification! (yes, finally.)\n` +
    `${EMOJIS.slime}**11/12/20 v1.10** - Added **!exp** and **!skull** commands, and remade the **!help** command! Check them out!\n` +
    `${EMOJIS.slime}**11/26/20 v2.0** - Changed output format, and added the !vote command.\n` +
    `${EMOJIS.slime}**11/27/20 v2.1** - Fixed more crashing bugs, lol.\n` +
    `${EMOJIS.slime}**12/04/20 v2.2** - Added more features to the !ptrain and !mptrain commands, including tick inputs as well as the tickrate output. Check it out!\n` +
    `${EMOJIS.slime}**12/07/20 v2.3** - Fixed even more crashing bugs! You guys like inputting a lot of big numbers, huh? \n` +
    `${EMOJIS.slime}**12/13/20 v2.4** - Added [statrate] to !stat command, !stat command now tells you the number of potions for power-training, !train now tells you the stats to deal 1 max damage. and !specdmg and !dmg now include critical damage! Keep the good suggestions coming!\n` +
    `${EMOJIS.slime}**12/21/20 v2.5** - Fixed more crashing bugs - I'm now spam proof! Woo! More updates coming next week.\n` +
    `${EMOJIS.slime}**01/09/21 v2.6** - Happy new year! Added the time it takes to kill the mob you can train in the !train command, working on adding it to the other commands as well!\n` +
    `${EMOJIS.slime}**01/23/21 v2.7** - Added new weapons to the !mino command, and added time to !ptrain, !mptrain, and !mino commands.\n` +
    `${EMOJIS.slime}**09/19/21 v2.8** - Added slash commands.\n` +
    `${EMOJIS.slime}**04/25/22 v3.0** - Completely migrated to slash commands. Bug fixes coming soon.\n` +
    `${EMOJIS.slime}**04/26/22 v3.1** - Fixed some bugs, optimized code, /weapon and /offline commands coming soon.\n` +
    `${EMOJIS.slime}**05/20/22 v3.2** - Fixed a bug that would skip certain mobs in the /train command, thanks to Forger#9792\n` +
    `${EMOJIS.slime}**08/01/22 v3.3** - Finished /weapon command. Try it out! (Report bugs to mimsqueeze)\n` +
    `${EMOJIS.slime}**09/17/22 v3.4** - Finished /offline command. Try it with either stat2 or hours! /potion, /simulatetrain, and /simulategrind commands coming soon!\n` +
    `${EMOJIS.slime}**12/31/22 v4.0** - Fixed a bug where buffs and stat were not consistent, fixed bug where gold emoji did not show, added the new rarity golden weapons, fixed drow mob levels, modified /weapon to work with new golden weapons, fixed output bug in /weapon, revised /stat and /offline command formula to be more accurate, bot now uses java i/o to get token, removed the /vote command, and added the new /oneshot command (thanks Cubels#0084 for the suggestion!)\n` +
    'However perhaps most importantly, the source code to the bot is now **public** on GitHub! Do /github for the link! Thanks for everyones support and Happy New Year~! :heart:\n';

  const message2 =
    `${EMOJIS.slime}**06/09/23 v4.1** - /stat now tells you how many potions you need for powertraining! Also fixed /weapon and /ptrain formulas to account for the update to powertraining. Also added the new /potioncost command that tells you the cost of a certain number of potions! Also added tracking command usage frequency. Happy power training everyone!${EMOJIS.slimeLord}\n` +
    `${EMOJIS.slime}**11/28/26 v5.0** - Rebuilt the bot from scratch in TypeScript + discord.js v14 with automatic sharding for 4,200+ servers, full unit tests, Docker 24/7 hosting support, and updated contact handle to **mimsqueeze**! Legacy Java v4.1 is archived on GitHub (/github), and community PRs are now open!${EMOJIS.slimeLord}\n`;

  return {
    type: 'embeds',
    embeds: [
      {
        title: `Changelog ${EMOJIS.slimeLord}${EMOJIS.slime}`,
        color: EMBED_COLOR,
        description: message,
      },
      {
        color: EMBED_COLOR,
        description: message2,
      },
    ],
  };
}

export function buildMoblistReply(): BotReply {
  let description = '';
  for (let x = 0; x < MOBS.length; x++) {
    description += `Mob ID: **${x}** - **${MOBS[x].name} ${MOBS[x].emoji}**\n`;
  }
  return singleEmbed('Moblist', description);
}

export const helpCommand: SlashCommand = {
  data: new SlashCommandBuilder().setName('help').setDescription('Returns a list of commands'),
  async execute(interaction) {
    await sendBotReply(interaction, buildHelpReply());
  },
};

export const githubCommand: SlashCommand = {
  data: new SlashCommandBuilder()
    .setName('github')
    .setDescription('Displays the github link for the bot code'),
  async execute(interaction) {
    await sendBotReply(interaction, buildGithubReply());
  },
};

export const inviteCommand: SlashCommand = {
  data: new SlashCommandBuilder()
    .setName('invite')
    .setDescription('Shows the invite link to add the bot to your server'),
  async execute(interaction) {
    await sendBotReply(interaction, buildInviteReply());
  },
};

export const infoCommand: SlashCommand = {
  data: new SlashCommandBuilder()
    .setName('info')
    .setDescription('Shows more information about the bot'),
  async execute(interaction) {
    await sendBotReply(interaction, buildInfoReply());
  },
};

export const changelogCommand: SlashCommand = {
  data: new SlashCommandBuilder().setName('changelog').setDescription('Shows the changelog'),
  async execute(interaction) {
    await sendBotReply(interaction, buildChangelogReply());
  },
};

export const moblistCommand: SlashCommand = {
  data: new SlashCommandBuilder().setName('moblist').setDescription('Returns a list of mob IDs'),
  async execute(interaction) {
    await sendBotReply(interaction, buildMoblistReply());
  },
};
