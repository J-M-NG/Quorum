import { createRng, hashSeed } from './prng';

const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;
const BASE36_ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const FALLBACK_ORIGIN = 'https://quorum.invalid';

/**
 * Formats a valid YYYY-MM-DD calendar date into a canonical QRM-YYYYMMDD daily seed.
 */
export function formatDailySeed(isoDate: string): string {
  const match = ISO_DATE_PATTERN.exec(isoDate);
  if (!match) {
    throw new Error(`Invalid ISO date format (expected YYYY-MM-DD): "${isoDate}"`);
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const probe = new Date(0);
  probe.setUTCFullYear(year, month - 1, day);
  if (
    Number.isNaN(probe.getTime()) ||
    probe.getUTCFullYear() !== year ||
    probe.getUTCMonth() !== month - 1 ||
    probe.getUTCDate() !== day
  ) {
    throw new Error(`Invalid calendar date: "${isoDate}"`);
  }

  return `QRM-${match[1]}${match[2]}${match[3]}`;
}

/**
 * Returns today's UTC date formatted as YYYY-MM-DD.
 */
export function todayUtcIso(): string {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Deterministically generates a shareable random seed from a numeric entropy source.
 */
export function generateRandomSeed(entropySource?: number): string {
  const input = String(entropySource ?? 1);
  const hashed = hashSeed(input);
  const rng = createRng(`${input}::${hashed}`);
  let suffix = '';
  for (let i = 0; i < 8; i += 1) {
    suffix += BASE36_ALPHABET[rng.nextInt(0, BASE36_ALPHABET.length - 1)];
  }
  return `QRM-R-${suffix}`;
}

/**
 * Extracts a non-empty seed query parameter from a URL search string.
 */
export function parseSeedFromSearch(search: string): string | null {
  const queryStart = search.indexOf('?');
  const query = queryStart >= 0 ? search.slice(queryStart + 1) : search;
  const params = new URLSearchParams(query);
  const raw = params.get('seed');
  if (raw === null) {
    return null;
  }
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Builds a shareable URL containing the specified seed parameter.
 */
export function buildSeedUrl(baseHref: string, seed: string): string {
  const trimmedSeed = seed.trim();
  if (trimmedSeed.length === 0) {
    throw new Error('Cannot build a seed URL with an empty seed');
  }

  try {
    const absoluteUrl = new URL(baseHref);
    absoluteUrl.searchParams.set('seed', trimmedSeed);
    return absoluteUrl.toString();
  } catch {
    const relativeUrl = new URL(baseHref, FALLBACK_ORIGIN);
    relativeUrl.searchParams.set('seed', trimmedSeed);
    return `${relativeUrl.pathname}${relativeUrl.search}${relativeUrl.hash}`;
  }
}
