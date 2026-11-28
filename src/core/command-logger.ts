import { readFile, writeFile } from 'node:fs/promises';

const DEFAULT_COMMANDS = [
  'train',
  'ptrain',
  'moblist',
  'oneshot',
  'weapon',
  'dmg',
  'stat',
  'offline',
  'exp',
  'grind',
  'skull',
  'potioncost',
  'help',
  'changelog',
  'info',
  'invite',
  'github',
] as const;

function defaultLogContent(): string {
  return ['Number of command usages', '', ...DEFAULT_COMMANDS.map((cmd) => `${cmd}: 0`), ''].join('\n');
}

/**
 * Serialized file-backed command usage counter compatible with the original commands.log format.
 */
export class CommandLogger {
  private readonly logPath: string;
  private queue: Promise<void> = Promise.resolve();

  constructor(logPath: string) {
    this.logPath = logPath;
  }

  public record(command: string): Promise<void> {
    this.queue = this.queue.then(() => this.increment(command)).catch((err) => {
      console.error(`Failed to update command log for "${command}":`, err);
    });
    return this.queue;
  }

  private async increment(command: string): Promise<void> {
    let originalContent: string;
    try {
      originalContent = await readFile(this.logPath, 'utf8');
    } catch {
      originalContent = defaultLogContent();
    }

    try {
      const lines = originalContent.split(/\r?\n/);
      // Remove trailing empty element produced by final newline
      if (lines.length > 0 && lines[lines.length - 1] === '') {
        lines.pop();
      }

      const prefix = `${command}: `;
      let found = false;
      const updated = lines.map((line) => {
        if (!found && line.startsWith(prefix)) {
          const count = Number.parseInt(line.slice(prefix.length).trim(), 10);
          if (!Number.isNaN(count)) {
            found = true;
            return `${command}: ${count + 1}`;
          }
        }
        return line;
      });

      if (!found) {
        updated.push(`${command}: 1`);
      }

      await writeFile(this.logPath, `${updated.join('\n')}\n`, 'utf8');
    } catch (err) {
      // Restore original content if an error occurred mid-update
      await writeFile(this.logPath, originalContent, 'utf8');
      throw err;
    }
  }
}
