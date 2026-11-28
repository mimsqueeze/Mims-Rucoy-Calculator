import { describe, expect, it } from 'vitest';
import { MOBS } from '../src/data/mobs.js';
import { WEAPONS } from '../src/data/weapons.js';
import {
  accuracy,
  autoMaxRawDamage,
  autoMinRawDamage,
  averageDamage,
  consistency,
  critAccuracy,
  expAtLevel,
  findStatLevel,
  maxCritDamage,
  maxDamage,
  maxRawCritDamage,
  maxTickrate,
  minDamage,
  normalAccuracy,
  powerTickrate,
  specialMagicMaxRawDamage,
  specialMagicMinRawDamage,
  specialMeldistMaxRawDamage,
  specialMeldistMinRawDamage,
  stat0to54,
  stat55to99,
  threshold,
  tickrate,
  timeToKill,
  totalAccuracy,
} from '../src/core/formulas.js';

describe('Static game data parity', () => {
  it('contains all 41 mobs (IDs 0..40) in exact v4.1 order', () => {
    expect(MOBS).toHaveLength(41);
    expect(MOBS[0].name).toBe('Rat Lv.1');
    expect(MOBS[20].name).toBe('Drow Mage Lv. 130');
    expect(MOBS[31].name).toBe('Dragon Hatchling Lv. 240');
    expect(MOBS[32].name).toBe('Lizard Captain lv.180');
    expect(MOBS[40].name).toBe('Yeti Lv.350');
  });

  it('contains all 34 weapons (IDs 0..33) in exact v4.1 order', () => {
    expect(WEAPONS).toHaveLength(34);
    expect(WEAPONS[0]).toMatchObject({ name: 'Training Weapon(4)', attack: 4, buffs: 0 });
    expect(WEAPONS[31]).toMatchObject({ name: 'Golden Weapon(54+3)', attack: 54, buffs: 3 });
    expect(WEAPONS[32]).toMatchObject({ name: 'Golden Weapon(56+4)', attack: 54, buffs: 3 });
    expect(WEAPONS[33]).toMatchObject({ name: 'Golden Weapon(58+5)', attack: 54, buffs: 3 });
  });
});

describe('Formulas parity with Formulas.java', () => {
  it('computes auto and special raw damages identically', () => {
    expect(autoMinRawDamage(300, 5, 250)).toBeCloseTo(137.5, 10);
    expect(autoMaxRawDamage(300, 5, 250)).toBeCloseTo(212.5, 10);

    expect(specialMeldistMinRawDamage(300, 5, 250)).toBeCloseTo(206.25, 10);
    expect(specialMeldistMaxRawDamage(300, 5, 250)).toBeCloseTo(318.75, 10);

    expect(specialMagicMinRawDamage(300, 5, 250)).toBeCloseTo(1.5 * ((1.05 * 300 * 5) / 20 + (9 * 250) / 32), 10);
    expect(specialMagicMaxRawDamage(300, 5, 250)).toBeCloseTo(1.5 * ((1.05 * 300 * 5) / 10 + (9 * 250) / 32), 10);
  });

  it('computes net damage, crit damage, and accuracy with caps', () => {
    // Mob 18 = Vampire Lv.110 (defense 186, health 530)
    const minRaw = autoMinRawDamage(300, 5, 250); // 137.5
    const maxRaw = autoMaxRawDamage(300, 5, 250); // 212.5
    const maxRawCrit = maxRawCritDamage(maxRaw); // 223.125

    expect(minDamage(minRaw, 18)).toBe(0);
    expect(maxDamage(maxRaw, 18)).toBeCloseTo(26.5, 10);
    expect(maxCritDamage(maxRawCrit, 18)).toBeCloseTo(37.125, 10);

    const nAcc = normalAccuracy(maxRaw, minRaw, 18);
    const cAcc = critAccuracy(maxRawCrit, maxRaw, 18);
    expect(nAcc).toBeCloseTo(26.5 / 75, 10);
    expect(cAcc).toBe(1.0);

    const acc = accuracy(maxRawCrit, maxRaw, minRaw, 18);
    expect(acc).toBeCloseTo(nAcc * 0.99 + 0.01, 10);

    const avg = averageDamage(acc, 26.5, 0, 37.125);
    expect(timeToKill(avg, 18)).toBeCloseTo(530 / avg, 10);
    expect(tickrate(acc, 3600)).toBeCloseTo(3600 * (1 - Math.pow(1 - acc, 10)), 10);
  });

  it('computes power training threshold, total accuracy, and max tickrate cap', () => {
    expect(maxTickrate(3)).toBe(10800);
    expect(maxTickrate(5)).toBe(18000);
    expect(maxTickrate(8)).toBe(18000);
    expect(threshold(4)).toBeCloseTo(1 - Math.pow(0.8251, 0.25), 10);

    const totAcc = totalAccuracy(0.2, 4);
    expect(totAcc).toBeCloseTo(1 - Math.pow(Math.pow(0.8, 4), 10), 10);
    expect(powerTickrate(totAcc, 14400)).toBeCloseTo(14400 * totAcc, 10);
  });

  it('computes exp and stat tick curves and inverse findStatLevel', () => {
    expect(expAtLevel(100)).toBeCloseTo(Math.pow(100, 100 / 1000 + 3), 10);
    expect(stat0to54(50)).toBeCloseTo(Math.pow(50, 50 / 1000 + 2.373), 10);
    expect(stat55to99(300)).toBeCloseTo(Math.pow(300, 300 / 1000 + 2.171), 10);

    expect(findStatLevel(stat0to54(40))).toBeCloseTo(40, 10);
    expect(findStatLevel(stat55to99(250))).toBeCloseTo(250, 10);
    expect(findStatLevel(stat55to99(1000) + 1e12)).toBe(-1);
  });

  it('computes one-shot consistency across 0%, crit-only, and normal ranges', () => {
    // Mob 0 = Rat Lv.1 (defense 4, health 25 => totalDefense 29)
    expect(consistency(25, 24, 12, 0)).toBe(0);
    // Crit only: maxRaw = 28, maxRawCrit = 29.4
    expect(consistency(29.4, 28, 14, 0)).toBeCloseTo(((29.4 - 29) / (29.4 - 28)) * 0.01, 10);
    // Normal + crit: minRaw = 20, maxRaw = 40 => (40 - 29) / 20 * 0.99 + 0.01
    expect(consistency(42, 40, 20, 0)).toBeCloseTo((11 / 20) * 0.99 + 0.01, 10);
  });
});
