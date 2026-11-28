import { MOBS } from '../data/mobs.js';

export function autoMinRawDamage(stat: number, weaponAtk: number, base: number): number {
  return (stat * weaponAtk) / 20 + base / 4;
}

export function autoMaxRawDamage(stat: number, weaponAtk: number, base: number): number {
  return (stat * weaponAtk) / 10 + base / 4;
}

export function specialMeldistMinRawDamage(stat: number, weaponAtk: number, base: number): number {
  return 1.5 * ((stat * weaponAtk) / 20 + base / 4);
}

export function specialMeldistMaxRawDamage(stat: number, weaponAtk: number, base: number): number {
  return 1.5 * ((stat * weaponAtk) / 10 + base / 4);
}

export function specialMagicMinRawDamage(stat: number, weaponAtk: number, base: number): number {
  return 1.5 * ((1.05 * stat * weaponAtk) / 20 + (9 * base) / 32);
}

export function specialMagicMaxRawDamage(stat: number, weaponAtk: number, base: number): number {
  return 1.5 * ((1.05 * stat * weaponAtk) / 10 + (9 * base) / 32);
}

export function minDamage(minRawDamage: number, pos: number): number {
  const dmg = minRawDamage - MOBS[pos].defense;
  return dmg < 0 ? 0 : dmg;
}

export function maxDamage(maxRawDamage: number, pos: number): number {
  return maxRawDamage - MOBS[pos].defense;
}

export function maxRawCritDamage(maxRawDamage: number): number {
  return maxRawDamage * 1.05;
}

export function maxCritDamage(maxRawCritDmg: number, pos: number): number {
  return maxRawCritDmg - MOBS[pos].defense;
}

export function normalAccuracy(maxRawDamage: number, minRawDamage: number, mobIndex: number): number {
  const acc = (maxRawDamage - MOBS[mobIndex].defense) / (maxRawDamage - minRawDamage);
  return acc > 1.0 ? 1.0 : acc;
}

export function critAccuracy(maxRawCritDmg: number, maxRawDamage: number, mobIndex: number): number {
  const acc = (maxRawCritDmg - MOBS[mobIndex].defense) / (maxRawCritDmg - maxRawDamage);
  return acc > 1.0 ? 1.0 : acc;
}

export function accuracy(
  maxRawCritDmg: number,
  maxRawDamage: number,
  minRawDamage: number,
  mobIndex: number,
): number {
  return (
    normalAccuracy(maxRawDamage, minRawDamage, mobIndex) * 0.99 +
    critAccuracy(maxRawCritDmg, maxRawDamage, mobIndex) * 0.01
  );
}

export function totalAccuracy(acc: number, tick: number): number {
  return 1.0 - Math.pow(Math.pow(1.0 - acc, tick), 10);
}

export function timeToKill(avgDmg: number, pos: number): number {
  return MOBS[pos].health / avgDmg;
}

export function averageDamage(
  acc: number,
  maxDmg: number,
  minDmg: number,
  maxCritDmg: number,
): number {
  return acc * (0.99 * ((maxDmg + minDmg) / 2)) + 0.01 * ((maxCritDmg + maxDmg) / 2);
}

export function tickrate(acc: number, maxTickrate: number): number {
  return maxTickrate * (1.0 - Math.pow(1.0 - acc, 10.0));
}

export function powerTickrate(totalAcc: number, maxTickrate: number): number {
  return maxTickrate * totalAcc;
}

export function maxTickrate(tick: number): number {
  if (tick <= 5) {
    return tick * 3600;
  }
  return 18000;
}

export function expAtLevel(base: number): number {
  return Math.pow(base, base / 1000 + 3);
}

export function stat0to54(stat: number): number {
  return Math.pow(stat, stat / 1000 + 2.373);
}

export function stat55to99(stat: number): number {
  return Math.pow(stat, stat / 1000 + 2.171);
}

export function statTicks(stat: number): number {
  return stat <= 54 ? stat0to54(stat) : stat55to99(stat);
}

export function findStatLevel(ticks2: number): number {
  if (ticks2 <= stat0to54(54)) {
    for (let stat = 5; stat <= 54; stat++) {
      if (ticks2 <= stat0to54(stat)) {
        const fract = (ticks2 - stat0to54(stat - 1)) / (stat0to54(stat) - stat0to54(stat - 1));
        return stat - 1 + fract;
      }
    }
  } else {
    for (let stat = 55; stat <= 1000; stat++) {
      if (ticks2 <= stat55to99(stat)) {
        const fract = (ticks2 - stat55to99(stat - 1)) / (stat55to99(stat) - stat55to99(stat - 1));
        return stat - 1 + fract;
      }
    }
  }
  return -1;
}

export function threshold(tick: number): number {
  return 1.0 - Math.pow(0.8251, 1.0 / tick);
}

export function consistency(
  maxRawCritDmg: number,
  maxRawDamage: number,
  minRawDamage: number,
  mobIndex: number,
): number {
  const health = MOBS[mobIndex].health;
  const defense = MOBS[mobIndex].defense;
  const totalDefense = health + defense;

  if (totalDefense - maxRawCritDmg > 0) {
    return 0;
  }

  const range = maxRawDamage - minRawDamage;
  const normalOneshots = maxRawDamage - totalDefense;
  if (normalOneshots > 0) {
    const normalConsistency = normalOneshots / range;
    return normalConsistency * 0.99 + 0.01;
  }

  const critRange = maxRawCritDmg - maxRawDamage;
  const criticalOneshots = maxRawCritDmg - totalDefense;
  return (criticalOneshots / critRange) * 0.01;
}
