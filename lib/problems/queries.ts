import { getSupabase } from '@/lib/supabase/server';
import type { ProblemFilters } from '@/lib/problems/filters';
import type {
  Difficulty,
  LanguageKey,
  ProblemDetail,
  ProblemListItem,
  ProblemListResponse,
} from '@/types/problem';

interface ProblemListViewRow {
  id: string;
  slug: string;
  name: string;
  difficulty: Difficulty;
  max_score: number;
  year_tags: number[] | null;
  created_at: string;
  tracks: string[] | null;
  topics: string[] | null;
}

const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
};

function mapRowToProblemListItem(row: ProblemListViewRow): ProblemListItem {
  return {
    slug: row.slug,
    name: row.name,
    difficulty_name: DIFFICULTY_LABELS[row.difficulty],
    max_score: row.max_score,
    tracks: row.tracks ?? [],
    topics: row.topics ?? [],
    year_tags: row.year_tags ?? [],
    // TODO: replace with real values once the submissions table exists (Tejas)
    solved_count: 0,
    total_count: 0,
    success_ratio: 0,
    status: 'unsolved',
  };
}

/** Queries published problems from problem_list_view using validated filters. */
export async function getProblemList(
  filters: ProblemFilters
): Promise<ProblemListResponse> {
  const supabase = getSupabase();

  let query = supabase
    .from('problem_list_view')
    .select('*', { count: 'exact' });

  if (filters.difficulty.length > 0) {
    query = query.in('difficulty', filters.difficulty);
  }
  if (filters.tracks.length > 0) {
    query = query.overlaps('tracks', filters.tracks);
  }
  if (filters.topics.length > 0) {
    query = query.overlaps('topics', filters.topics);
  }
  if (filters.years.length > 0) {
    query = query.overlaps('year_tags', filters.years);
  }
  if (filters.search.length > 0) {
    query = query.ilike('name', `%${filters.search}%`);
  }

  query =
    filters.sort === 'title'
      ? query.order('name', { ascending: true })
      : query.order('created_at', { ascending: false });

  const { data, count, error } = await query
    .range(filters.offset, filters.offset + filters.limit - 1)
    .overrideTypes<Array<ProblemListViewRow>, { merge: false }>();

  if (error) {
    console.error(error);
    throw new Error('Failed to load problems');
  }

  const models = (data ?? []).map(mapRowToProblemListItem);
  return { total: count ?? 0, models };
}

interface ProblemRow {
  id: string;
  slug: string;
  title: string;
  statement_md: string;
  constraints_md: string | null;
  difficulty: Difficulty;
  max_score: number;
  time_limit_ms: number;
  memory_limit_mb: number;
  year_tags: number[] | null;
}

interface SampleTestRow {
  input: string;
  expected_output: string;
}

interface StarterCodeRow {
  language: string;
  code: string;
}

const LANGUAGE_KEY_MAP = new Map<string, LanguageKey>([
  ['c', 'c'],
  ['cpp', 'cpp'],
  ['java', 'java'],
  ['python', 'python'],
]);

/** Fetches a single published problem with sample tests and starter code by slug. */
export async function getProblemBySlug(
  slug: string
): Promise<ProblemDetail | null> {
  const supabase = getSupabase();

  const { data: problem, error: problemError } = await supabase
    .from('problems')
    .select(
      'id, slug, title, statement_md, constraints_md, difficulty, max_score, time_limit_ms, memory_limit_mb, year_tags'
    )
    .eq('slug', slug)
    .eq('is_published', true)
    .maybeSingle()
    .overrideTypes<ProblemRow, { merge: false }>();

  if (problemError) {
    console.error(problemError);
    throw new Error('Failed to load problem');
  }

  if (!problem) {
    return null;
  }

  const [
    { data: sampleRows, error: sampleError },
    { data: starterRows, error: starterError },
  ] = await Promise.all([
    supabase
      .from('test_cases')
      .select('input, expected_output')
      .eq('problem_id', problem.id)
      .eq('is_sample', true)
      .order('position', { ascending: true })
      .overrideTypes<Array<SampleTestRow>, { merge: false }>(),
    supabase
      .from('starter_code')
      .select('language, code')
      .eq('problem_id', problem.id)
      .overrideTypes<Array<StarterCodeRow>, { merge: false }>(),
  ]);

  if (sampleError) {
    console.error(sampleError);
    throw new Error('Failed to load problem');
  }

  if (starterError) {
    console.error(starterError);
    throw new Error('Failed to load problem');
  }

  const starter_code: Partial<Record<LanguageKey, string>> = {};
  for (const row of starterRows ?? []) {
    const langKey = LANGUAGE_KEY_MAP.get(row.language);
    if (langKey) {
      starter_code[langKey] = row.code;
    }
  }

  return {
    slug: problem.slug,
    title: problem.title,
    statement_md: problem.statement_md,
    constraints_md: problem.constraints_md,
    difficulty: problem.difficulty,
    max_score: problem.max_score,
    time_limit_ms: problem.time_limit_ms,
    memory_limit_mb: problem.memory_limit_mb,
    year_tags: problem.year_tags ?? [],
    samples: (sampleRows ?? []).map((row) => ({
      input: row.input,
      expected_output: row.expected_output,
    })),
    starter_code,
  };
}
