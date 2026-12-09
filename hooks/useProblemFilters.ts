'use client';

import { useCallback } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

const VALID_YEARS = new Set<number>([2, 3, 4]);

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

function toggleParamValue(
  params: URLSearchParams,
  key: string,
  value: string
): void {
  const current = params.getAll(key);
  const exists = current.includes(value);
  params.delete(key);
  const next = exists
    ? current.filter((item) => item !== value)
    : [...current, value];
  for (const item of next) {
    params.append(key, item);
  }
}

export interface UseProblemFiltersResult {
  difficulty: string[];
  track: string | null;
  topics: string[];
  years: number[];
  search: string;
  sort: 'newest' | 'title';
  offset: number;
  limit: number;
  toggleDifficulty: (value: string) => void;
  setTrack: (slug: string | null) => void;
  toggleTopic: (slug: string) => void;
  toggleYear: (value: number) => void;
  setSearch: (value: string) => void;
  setSort: (value: 'newest' | 'title') => void;
  setOffset: (value: number) => void;
  clearAll: () => void;
  hasActiveFilters: boolean;
}

/** Reads and updates /practice filter, search, sort, and pagination state in the URL. */
export function useProblemFilters(): UseProblemFiltersResult {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const difficulty = searchParams.getAll('difficulty');
  const track = searchParams.getAll('track')[0] ?? null;
  const topics = searchParams.getAll('topic');
  const years = searchParams
    .getAll('year')
    .map((value) => value.trim())
    .filter((value) => value.length > 0)
    .map(Number)
    .filter((year) => VALID_YEARS.has(year));
  const search = searchParams.get('search') ?? '';
  const sort = searchParams.get('sort') === 'title' ? 'title' : 'newest';
  const offset = parseIntParam(searchParams.get('offset'), 0, 0);
  const limit = parseIntParam(searchParams.get('limit'), 20, 1, 50);

  const hasActiveFilters =
    difficulty.length > 0 ||
    track !== null ||
    topics.length > 0 ||
    years.length > 0 ||
    search.trim().length > 0;

  const updateParams = useCallback(
    (mutator: (params: URLSearchParams) => void, resetOffset = true) => {
      const params = new URLSearchParams(searchParams.toString());
      mutator(params);
      if (resetOffset) {
        params.delete('offset');
      }
      const queryString = params.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams]
  );

  const toggleDifficulty = useCallback(
    (value: string) => {
      updateParams((params) => toggleParamValue(params, 'difficulty', value));
    },
    [updateParams]
  );

  const setTrack = useCallback(
    (slug: string | null) => {
      updateParams((params) => {
        params.delete('track');
        if (slug) {
          params.set('track', slug);
        }
      });
    },
    [updateParams]
  );

  const toggleTopic = useCallback(
    (slug: string) => {
      updateParams((params) => toggleParamValue(params, 'topic', slug));
    },
    [updateParams]
  );

  const toggleYear = useCallback(
    (value: number) => {
      updateParams((params) =>
        toggleParamValue(params, 'year', String(value))
      );
    },
    [updateParams]
  );

  const setSearch = useCallback(
    (value: string) => {
      updateParams((params) => {
        const trimmed = value.trim();
        if (trimmed) {
          params.set('search', trimmed);
        } else {
          params.delete('search');
        }
      });
    },
    [updateParams]
  );

  const setSort = useCallback(
    (value: 'newest' | 'title') => {
      updateParams((params) => {
        if (value === 'title') {
          params.set('sort', 'title');
        } else {
          params.delete('sort');
        }
      });
    },
    [updateParams]
  );

  const setOffset = useCallback(
    (value: number) => {
      updateParams((params) => {
        const safeOffset = Number.isFinite(value)
          ? Math.max(0, Math.floor(value))
          : 0;
        if (safeOffset === 0) {
          params.delete('offset');
        } else {
          params.set('offset', String(safeOffset));
        }
      }, false);
    },
    [updateParams]
  );

  const clearAll = useCallback(() => {
    updateParams((params) => {
      params.delete('difficulty');
      params.delete('track');
      params.delete('topic');
      params.delete('year');
      params.delete('search');
      params.delete('sort');
      params.delete('offset');
    });
  }, [updateParams]);

  return {
    difficulty,
    track,
    topics,
    years,
    search,
    sort,
    offset,
    limit,
    toggleDifficulty,
    setTrack,
    toggleTopic,
    toggleYear,
    setSearch,
    setSort,
    setOffset,
    clearAll,
    hasActiveFilters,
  };
}
