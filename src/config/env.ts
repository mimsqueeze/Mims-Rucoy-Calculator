import 'dotenv/config';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const LEGACY_PLACEHOLDER = '(Delete this and paste your token here)';

export interface BotConfig {
  token: string;
  guildId?: string;
  commandsLogPath: string;
}

export function loadConfig(): BotConfig {
  let token = process.env.DISCORD_TOKEN?.trim() ?? '';

  // Optional legacy fallback to Token.env for local transitions
  if (!token) {
    const legacyPath = resolve(process.cwd(), 'Token.env');
    if (existsSync(legacyPath)) {
      const firstLine = readFileSync(legacyPath, 'utf8').split(/\r?\n/)[0]?.trim() ?? '';
      if (firstLine && firstLine !== LEGACY_PLACEHOLDER) {
        token = firstLine;
      }
    }
  }

  if (!token) {
    throw new Error(
      'Missing DISCORD_TOKEN. Copy .env.example to .env and set DISCORD_TOKEN=<your_bot_token>.',
    );
  }

  return {
    token,
    guildId: process.env.GUILD_ID?.trim() || undefined,
    commandsLogPath: resolve(process.cwd(), process.env.COMMANDS_LOG_PATH?.trim() || 'commands.log'),
  };
}
