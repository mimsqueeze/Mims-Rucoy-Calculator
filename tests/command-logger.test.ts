import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { CommandLogger } from '../src/core/command-logger.js';

describe('CommandLogger', () => {
  const tempDirs: string[] = [];

  afterEach(async () => {
    await Promise.all(tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })));
  });

  it('increments exact command lines without substring collisions and serializes concurrent writes', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'rucoy-log-'));
    tempDirs.push(dir);
    const logPath = join(dir, 'commands.log');

    await writeFile(logPath, 'Number of command usages\n\ntrain: 0\nptrain: 0\nstat: 2\n', 'utf8');
    const logger = new CommandLogger(logPath);

    await Promise.all([
      logger.record('ptrain'),
      logger.record('ptrain'),
      logger.record('train'),
      logger.record('stat'),
    ]);

    const content = await readFile(logPath, 'utf8');
    expect(content).toBe('Number of command usages\n\ntrain: 1\nptrain: 2\nstat: 3\n');
  });

  it('initializes commands.log automatically when missing', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'rucoy-log-'));
    tempDirs.push(dir);
    const logPath = join(dir, 'commands.log');

    const logger = new CommandLogger(logPath);
    await logger.record('exp');

    const content = await readFile(logPath, 'utf8');
    expect(content).toContain('Number of command usages\n\n');
    expect(content).toContain('exp: 1\n');
    expect(content).toContain('train: 0\n');
  });
});
