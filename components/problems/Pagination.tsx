'use client';

import { Button } from '@/components/ui/button';
import { useProblemFilters } from '@/hooks/useProblemFilters';

export interface PaginationProps {
  total: number;
  offset: number;
  limit: number;
}

/** Previous/next pagination controls backed by URL offset state. */
export function Pagination({ total, offset, limit }: PaginationProps) {
  const { setOffset } = useProblemFilters();

  if (limit <= 0 || total <= limit) {
    return null;
  }

  const currentPage = Math.floor(offset / limit) + 1;
  const totalPages = Math.ceil(total / limit);

  return (
    <div className="flex items-center justify-between gap-4 pt-2">
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={currentPage <= 1}
        onClick={() => setOffset(Math.max(0, offset - limit))}
      >
        Previous
      </Button>
      <span className="text-sm text-muted-foreground">
        Page {currentPage} of {totalPages}
      </span>
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={currentPage >= totalPages}
        onClick={() => setOffset(offset + limit)}
      >
        Next
      </Button>
    </div>
  );
}
