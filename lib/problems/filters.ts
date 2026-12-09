import type { Difficulty } from '@/types/problem';

export interface ProblemFilters {
  offset: number;
  limit: number;
  difficulty: Difficulty[];
  tracks: string[];
  topics: string[];
  years: number[];
  search: string;
  sort: 'newest' | 'title';
}

const VALID_DIFFICULTIES = new Map<string, Difficulty>([
  ['easy', 'easy'],
  ['medium', 'medium'],
  ['hard', 'hard'],
]);

const VALID_YEARS = new Set<number>([2, 3, 4]);
const SLUG_PATTERN = /^[a-zA-Z0-9-]+$/;

function parseIntParam(
  raw: string | null,
  fallback: number,
  min: number,
  max?: number
): number {
  if (raw === null) return fallback;
  const trimmed = raw.trim();
  if (!/^-?\d+$/.test(trimmed)) return fallback;
  const parsed = Number(trimmed);
  if (!Number.isSafeInteger(parsed)) return fallback;
  const clampedMin = Math.max(min, parsed);
  return max !== undefined ? Math.min(max, clampedMin) : clampedMin;
}

function parseSlugList(values: string[]): string[] {
  return values
    .map((value) => value.trim())
    .filter((value) => SLUG_PATTERN.test(value))
    .slice(0, 10);
}

/** Parses and validates problem list query parameters into typed filters. */
export function parseProblemFilters(params: URLSearchParams): ProblemFilters {
  const offset = parseIntParam(params.get('offset'), 0, 0);
  const limit = parseIntParam(params.get('limit'), 20, 1, 50);

  const difficulty: Difficulty[] = [];
  for (const rawDifficulty of params.getAll('difficulty')) {
    const matched = VALID_DIFFICULTIES.get(rawDifficulty);
    if (matched) {
      difficulty.push(matched);
    }
  }

  const tracks = parseSlugList(params.getAll('track'));
  const topics = parseSlugList(params.getAll('topic'));

  const years = params
    .getAll('year')
    .map((value) => value.trim())
    .filter((value) => value.length > 0)
    .map(Number)
    .filter((year) => VALID_YEARS.has(year));

  const search = (params.get('search') ?? '').trim().slice(0, 100);
  const sort = params.get('sort') === 'title' ? 'title' : 'newest';

  return {
    offset,
    limit,
    difficulty,
    tracks,
    topics,
    years,
    search,
    sort,
  };
}
