import { Suspense } from 'react';
import { FilterBar } from '@/components/problems/FilterBar';
import { Pagination } from '@/components/problems/Pagination';
import { ProblemTable } from '@/components/problems/ProblemTable';
import { parseProblemFilters } from '@/lib/problems/filters';
import { getProblemList } from '@/lib/problems/queries';

type SearchParamsInput = Promise<Record<string, string | string[] | undefined>>;

function toURLSearchParams(
  raw: Record<string, string | string[] | undefined>
): URLSearchParams {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(raw)) {
    if (typeof value === 'string') {
      params.append(key, value);
    } else if (Array.isArray(value)) {
      for (const item of value) {
        params.append(key, item);
      }
    }
  }
  return params;
}

async function PracticeResults({
  searchParams,
}: {
  searchParams: SearchParamsInput;
}) {
  const resolvedParams = await searchParams;
  const filters = parseProblemFilters(toURLSearchParams(resolvedParams));

  let result;
  try {
    result = await getProblemList(filters);
  } catch {
    return (
      <div
        role="alert"
        className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
      >
        Failed to load problems. Please try again later.
      </div>
    );
  }

  return (
    <>
      <ProblemTable problems={result.models} />
      <p className="text-sm text-muted-foreground">
        Showing {result.models.length} of {result.total} problems
      </p>
      <Suspense fallback={null}>
        <Pagination
          total={result.total}
          offset={filters.offset}
          limit={filters.limit}
        />
      </Suspense>
    </>
  );
}

/** Server component page rendering practice filters, problems table, and pagination. */
export default function PracticePage({
  searchParams,
}: {
  searchParams: SearchParamsInput;
}) {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold tracking-tight">Practice Problems</h1>
      <Suspense fallback={null}>
        <FilterBar />
      </Suspense>
      <Suspense
        fallback={
          <p className="text-sm text-muted-foreground">Loading problems...</p>
        }
      >
        <PracticeResults searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
