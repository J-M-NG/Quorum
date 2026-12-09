export interface Rng {
  next(): number;
  nextInt(min: number, maxInclusive: number): number;
  pick<T>(items: readonly T[]): T;
  pickDistinct<T>(items: readonly T[], count: number): T[];
}

const FNV_OFFSET_BASIS = 0x811c9dc5;
const FNV_PRIME = 0x01000193;

/**
 * Computes an unsigned 32-bit FNV-1a hash from a seed string.
 */
export function hashSeed(seed: string): number {
  let hash = FNV_OFFSET_BASIS;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, FNV_PRIME);
  }
  return hash >>> 0;
}

/**
 * Creates a deterministic Mulberry32 pseudo-random number generator from a seed string.
 */
export function createRng(seed: string): Rng {
  let state = hashSeed(seed);

  const next = (): number => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const nextInt = (min: number, maxInclusive: number): number => {
    if (!Number.isInteger(min) || !Number.isInteger(maxInclusive)) {
      throw new Error(`nextInt bounds must be integers (received ${min}, ${maxInclusive})`);
    }
    if (maxInclusive < min) {
      throw new Error(`nextInt maxInclusive (${maxInclusive}) must be >= min (${min})`);
    }
    const span = maxInclusive - min + 1;
    return min + Math.floor(next() * span);
  };

  const pick = <T>(items: readonly T[]): T => {
    if (items.length === 0) {
      throw new Error('Cannot pick an item from an empty array');
    }
    return items[nextInt(0, items.length - 1)];
  };

  const pickDistinct = <T>(items: readonly T[], count: number): T[] => {
    if (!Number.isInteger(count) || count < 0) {
      throw new Error(`pickDistinct count must be a non-negative integer (received ${count})`);
    }
    if (count > items.length) {
      throw new Error(
        `pickDistinct requested ${count} items, but only ${items.length} are available`,
      );
    }
    if (count === 0) {
      return [];
    }
    const pool = [...items];
    for (let i = 0; i < count; i += 1) {
      const swapIndex = nextInt(i, pool.length - 1);
      const current = pool[i];
      pool[i] = pool[swapIndex];
      pool[swapIndex] = current;
    }
    return pool.slice(0, count);
  };

  return {
    next,
    nextInt,
    pick,
    pickDistinct,
  };
}

/**
 * Derives an independent deterministic RNG stream by salting a base seed.
 */
export function deriveRng(baseSeed: string, salt: string): Rng {
  return createRng(`${baseSeed}::${salt}`);
}
