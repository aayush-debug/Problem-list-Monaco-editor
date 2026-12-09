import { notFound, unstable_rethrow } from 'next/navigation';
import { ProblemView } from '@/components/problem-page/ProblemView';
import { getProblemBySlug } from '@/lib/problems/queries';

const SLUG_PATTERN = /^[a-z0-9-]{1,100}$/;

/** Server page rendering a published problem workspace by slug. */
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!SLUG_PATTERN.test(slug)) {
    notFound();
  }

  let problem;
  try {
    problem = await getProblemBySlug(slug);
  } catch (error) {
    unstable_rethrow(error);
    return (
      <div className="container mx-auto px-4 py-4 text-sm text-destructive">
        Could not load this problem. Please try again.
      </div>
    );
  }

  if (!problem) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-4">
      <ProblemView problem={problem} mode="practice" />
    </div>
  );
}
