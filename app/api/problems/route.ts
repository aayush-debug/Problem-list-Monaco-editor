import { unstable_rethrow } from 'next/navigation';
import { parseProblemFilters } from '@/lib/problems/filters';
import { getProblemList } from '@/lib/problems/queries';

/** Handles GET /api/problems requests with query-string filtering and pagination. */
export async function GET(request: Request) {
  try {
    const filters = parseProblemFilters(new URL(request.url).searchParams);
    const result = await getProblemList(filters);
    return Response.json(result);
  } catch (error) {
    unstable_rethrow(error);
    console.error(error);
    return Response.json(
      { error: 'Failed to load problems' },
      { status: 500 }
    );
  }
}
