import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  buildSeedUrl,
  formatDailySeed,
  generateRandomSeed,
  parseSeedFromSearch,
  todayUtcIso,
} from './dailySeed';
import { createRng, deriveRng, hashSeed } from './prng';

describe('prng', () => {
  it('computes deterministic 32-bit unsigned FNV-1a hashes', () => {
    expect(hashSeed('')).toBe(0x811c9dc5);

    const a1 = hashSeed('QRM-20261209');
    const a2 = hashSeed('QRM-20261209');
    const b = hashSeed('QRM-20261210');

    expect(a1).toBe(a2);
    expect(a1).not.toBe(b);
    expect(Number.isInteger(a1)).toBe(true);
    expect(a1).toBeGreaterThanOrEqual(0);
    expect(a1).toBeLessThanOrEqual(0xffffffff);
  });

  it('produces identical sequences for identical seeds and diverges across seeds', () => {
    const rngA = createRng('quorum-alpha');
    const rngB = createRng('quorum-alpha');
    const rngC = createRng('quorum-beta');

    const seqA = Array.from({ length: 20 }, () => rngA.next());
    const seqB = Array.from({ length: 20 }, () => rngB.next());
    const seqC = Array.from({ length: 20 }, () => rngC.next());

    expect(seqA).toEqual(seqB);
    expect(seqA).not.toEqual(seqC);
    for (const value of seqA) {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });

  it('supports nextInt within inclusive bounds and rejects invalid bounds', () => {
    const rng = createRng('bounds-seed');
    const seen = new Set<number>();

    for (let i = 0; i < 200; i += 1) {
      const value = rng.nextInt(1, 4);
      expect(Number.isInteger(value)).toBe(true);
      expect(value).toBeGreaterThanOrEqual(1);
      expect(value).toBeLessThanOrEqual(4);
      seen.add(value);
    }

    expect(seen).toEqual(new Set([1, 2, 3, 4]));
    expect(rng.nextInt(7, 7)).toBe(7);
    expect(() => rng.nextInt(5, 4)).toThrow();
    expect(() => rng.nextInt(1.5, 4)).toThrow();
  });

  it('picks items deterministically and throws on empty arrays', () => {
    const items = ['alpha', 'beta', 'gamma', 'delta'] as const;
    const rngA = createRng('pick-seed');
    const rngB = createRng('pick-seed');

    const picksA = Array.from({ length: 12 }, () => rngA.pick(items));
    const picksB = Array.from({ length: 12 }, () => rngB.pick(items));

    expect(picksA).toEqual(picksB);
    for (const item of picksA) {
      expect(items).toContain(item);
    }

    expect(() => rngA.pick([])).toThrow();
  });

  it('picks distinct items without mutating input and validates count', () => {
    const source = [10, 20, 30, 40, 50];
    const snapshot = [...source];
    const rngA = createRng('distinct-seed');
    const rngB = createRng('distinct-seed');

    const pickedA = rngA.pickDistinct(source, 3);
    const pickedB = rngB.pickDistinct(source, 3);

    expect(pickedA).toEqual(pickedB);
    expect(pickedA).toHaveLength(3);
    expect(new Set(pickedA).size).toBe(3);
    expect(source).toEqual(snapshot);

    expect(rngA.pickDistinct(source, 0)).toEqual([]);
    const allItems = rngA.pickDistinct(source, source.length);
    expect(allItems.sort((a, b) => a - b)).toEqual(source);

    expect(() => rngA.pickDistinct(source, -1)).toThrow();
    expect(() => rngA.pickDistinct(source, source.length + 1)).toThrow();
    expect(() => rngA.pickDistinct(source, 1.5)).toThrow();
  });

  it('derives independent deterministic streams per salt', () => {
    const streamOneA = deriveRng('QRM-20261209', 'opponent');
    const streamOneB = deriveRng('QRM-20261209', 'opponent');
    const streamTwo = deriveRng('QRM-20261209', 'modifiers');

    const drawOneA = Array.from({ length: 8 }, () => streamOneA.nextInt(0, 100));
    const drawOneB = Array.from({ length: 8 }, () => streamOneB.nextInt(0, 100));
    const drawTwo = Array.from({ length: 8 }, () => streamTwo.nextInt(0, 100));

    expect(drawOneA).toEqual(drawOneB);
    expect(drawOneA).not.toEqual(drawTwo);
  });
});

describe('dailySeed', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('formats valid ISO dates and rejects invalid calendar dates', () => {
    expect(formatDailySeed('2026-12-09')).toBe('QRM-20261209');
    expect(formatDailySeed('2024-02-29')).toBe('QRM-20240229');

    expect(() => formatDailySeed('2025-02-29')).toThrow();
    expect(() => formatDailySeed('2026-02-30')).toThrow();
    expect(() => formatDailySeed('2026-13-01')).toThrow();
    expect(() => formatDailySeed('2026-00-10')).toThrow();
    expect(() => formatDailySeed('2026/12/09')).toThrow();
    expect(() => formatDailySeed('not-a-date')).toThrow();
    expect(() => formatDailySeed('')).toThrow();
  });

  it('returns today UTC ISO date compatible with formatDailySeed', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-09T23:45:00Z'));

    const iso = todayUtcIso();
    expect(iso).toBe('2026-12-09');
    expect(formatDailySeed(iso)).toBe('QRM-20261209');
  });

  it('generates deterministic random seeds in QRM-R-XXXXXXXX uppercase base36 format', () => {
    const defaultSeedA = generateRandomSeed();
    const defaultSeedB = generateRandomSeed(1);
    const seed42A = generateRandomSeed(42);
    const seed42B = generateRandomSeed(42);
    const seed99 = generateRandomSeed(99);

    expect(defaultSeedA).toBe(defaultSeedB);
    expect(seed42A).toBe(seed42B);
    expect(seed42A).not.toBe(seed99);
    expect(defaultSeedA).toMatch(/^QRM-R-[0-9A-Z]{8}$/);
    expect(seed42A).toMatch(/^QRM-R-[0-9A-Z]{8}$/);
    expect(seed99).toMatch(/^QRM-R-[0-9A-Z]{8}$/);
  });

  it('round-trips seeds through buildSeedUrl and parseSeedFromSearch', () => {
    const seed = 'QRM-R-7K9P2M4X';
    const url = buildSeedUrl('https://quorum.example/arena?mode=daily#panel', seed);
    const parsedUrl = new URL(url);

    expect(parsedUrl.searchParams.get('mode')).toBe('daily');
    expect(parsedUrl.hash).toBe('#panel');
    expect(parseSeedFromSearch(parsedUrl.search)).toBe(seed);

    const updatedUrl = buildSeedUrl(url, 'QRM-20261209');
    expect(parseSeedFromSearch(new URL(updatedUrl).search)).toBe('QRM-20261209');

    const relativeUrl = buildSeedUrl('/play?tab=briefing', 'custom-seed-1');
    expect(relativeUrl).toBe('/play?tab=briefing&seed=custom-seed-1');
    expect(parseSeedFromSearch(relativeUrl)).toBe('custom-seed-1');

    expect(parseSeedFromSearch('seed=QRM-20261209')).toBe('QRM-20261209');
    expect(parseSeedFromSearch('')).toBeNull();
    expect(parseSeedFromSearch('?')).toBeNull();
    expect(parseSeedFromSearch('?seed=   ')).toBeNull();
    expect(() => buildSeedUrl('https://quorum.example/', '   ')).toThrow();
  });
});
