import { dmgCommand } from './dmg.js';
import { expCommand } from './exp.js';
import { grindCommand } from './grind.js';
import {
  changelogCommand,
  githubCommand,
  helpCommand,
  infoCommand,
  inviteCommand,
  moblistCommand,
} from './info-commands.js';
import { offlineCommand } from './offline.js';
import { oneshotCommand } from './oneshot.js';
import { potioncostCommand } from './potioncost.js';
import { ptrainCommand } from './ptrain.js';
import { skullCommand } from './skull.js';
import { statCommand } from './stat.js';
import { trainCommand } from './train.js';
import { SlashCommand } from './types.js';
import { weaponCommand } from './weapon.js';

export const ALL_COMMANDS: readonly SlashCommand[] = [
  helpCommand,
  githubCommand,
  inviteCommand,
  infoCommand,
  changelogCommand,
  expCommand,
  skullCommand,
  potioncostCommand,
  grindCommand,
  trainCommand,
  statCommand,
  ptrainCommand,
  dmgCommand,
  weaponCommand,
  offlineCommand,
  oneshotCommand,
  moblistCommand,
];

export const COMMAND_MAP: ReadonlyMap<string, SlashCommand> = new Map(
  ALL_COMMANDS.map((cmd) => [cmd.data.name, cmd]),
);
