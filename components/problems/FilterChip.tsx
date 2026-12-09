'use client';

import { cn } from '@/lib/utils';

export interface FilterChipProps {
  label: string;
  selected: boolean;
  onClick: () => void;
}

/** Pill toggle button for practice filter options. */
export function FilterChip({ label, selected, onClick }: FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        'cursor-pointer rounded-full border px-3 py-1 text-sm transition-colors',
        selected
          ? 'border-zinc-900 bg-zinc-900 text-white'
          : 'border-border bg-transparent text-foreground hover:bg-muted'
      )}
    >
      {label}
    </button>
  );
}
