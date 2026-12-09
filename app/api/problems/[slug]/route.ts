import { unstable_rethrow } from 'next/navigation';
import { getProblemBySlug } from '@/lib/problems/queries';

const SLUG_PATTERN = /^[a-z0-9-]{1,100}$/;

/** Handles GET /api/problems/[slug] requests for published problem details. */
export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    if (!SLUG_PATTERN.test(slug)) {
      return Response.json({ error: 'Invalid slug' }, { status: 400 });
    }

    const problem = await getProblemBySlug(slug);
    if (!problem) {
      return Response.json({ error: 'Problem not found' }, { status: 404 });
    }

    return Response.json(problem);
  } catch (error) {
    unstable_rethrow(error);
    console.error(error);
    return Response.json(
      { error: 'Failed to load problem' },
      { status: 500 }
    );
  }
}
