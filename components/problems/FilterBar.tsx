'use client';

import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { FilterChip } from '@/components/problems/FilterChip';
import { SearchBox } from '@/components/problems/SearchBox';
import { useProblemFilters } from '@/hooks/useProblemFilters';
import {
  DIFFICULTY_OPTIONS,
  SORT_OPTIONS,
  TOPIC_OPTIONS,
  TRACK_OPTIONS,
  YEAR_OPTIONS,
} from '@/lib/problems/constants';

function FilterRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-3">
      <span className="w-20 shrink-0 pt-1 text-xs font-medium text-muted-foreground">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

/** Filter chips, search input, sort selector, and clear button for /practice. */
export function FilterBar() {
  const {
    difficulty,
    track,
    topics,
    years,
    search,
    sort,
    toggleDifficulty,
    setTrack,
    toggleTopic,
    toggleYear,
    setSearch,
    setSort,
    clearAll,
    hasActiveFilters,
  } = useProblemFilters();

  return (
    <div className="flex flex-col gap-3">
      <FilterRow label="Track">
        <FilterChip
          label="All"
          selected={track === null}
          onClick={() => setTrack(null)}
        />
        {TRACK_OPTIONS.map((option) => (
          <FilterChip
            key={option.slug}
            label={option.label}
            selected={track === option.slug}
            onClick={() => setTrack(option.slug)}
          />
        ))}
      </FilterRow>

      <FilterRow label="Year">
        {YEAR_OPTIONS.map((option) => (
          <FilterChip
            key={option.value}
            label={option.label}
            selected={years.includes(option.value)}
            onClick={() => toggleYear(option.value)}
          />
        ))}
      </FilterRow>

      <FilterRow label="Difficulty">
        {DIFFICULTY_OPTIONS.map((option) => (
          <FilterChip
            key={option.value}
            label={option.label}
            selected={difficulty.includes(option.value)}
            onClick={() => toggleDifficulty(option.value)}
          />
        ))}
      </FilterRow>

      <FilterRow label="Topic">
        {TOPIC_OPTIONS.map((option) => (
          <FilterChip
            key={option.slug}
            label={option.label}
            selected={topics.includes(option.slug)}
            onClick={() => toggleTopic(option.slug)}
          />
        ))}
      </FilterRow>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <SearchBox value={search} onChange={setSearch} />
        <label className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <span>Sort</span>
          <select
            aria-label="Sort problems"
            value={sort}
            onChange={(event) =>
              setSort(event.target.value === 'title' ? 'title' : 'newest')
            }
            className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm font-normal text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        {hasActiveFilters && (
          <Button type="button" variant="ghost" onClick={clearAll}>
            Clear filters
          </Button>
        )}
      </div>
    </div>
  );
}
