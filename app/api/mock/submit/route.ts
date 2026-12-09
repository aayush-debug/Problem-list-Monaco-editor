// MOCK ONLY. Does not run any code. Remove once the real judge is connected.

import { MAX_CODE_SIZE_BYTES } from '@/lib/limits';
import type {
  SubmissionResult,
  TestResult,
  VerdictKey,
} from '@/types/submission';

const VALID_LANGUAGES = new Set<string>(['c', 'cpp', 'java', 'python']);
const FIXED_TIMES_MS = [12, 18, 25, 40] as const;
const FIXED_MEMORY_KB = [2048, 2100, 2200, 2300] as const;

type MockMode = 'ce' | 're' | 'tle' | 'wa' | 'success';

function detectMockMode(code: string): MockMode {
  if (code.includes('mock:ce')) return 'ce';
  if (code.includes('mock:re')) return 're';
  if (code.includes('mock:tle')) return 'tle';
  if (code.includes('mock:wa')) return 'wa';
  return 'success';
}

function buildMockResults(mode: Exclude<MockMode, 'ce'>): TestResult[] {
  return FIXED_TIMES_MS.map((baseTime, idx) => {
    const index = idx + 1;
    let verdict: VerdictKey = 'accepted';
    let timeMs: number = baseTime;

    if (mode === 'wa' && index === 3) {
      verdict = 'wrong_answer';
    } else if (mode === 'tle' && index === 2) {
      verdict = 'time_limit';
      timeMs = 2000;
    } else if (mode === 're' && index === 4) {
      verdict = 'runtime_error';
    }

    return {
      index,
      verdict,
      time_ms: timeMs,
      memory_kb: FIXED_MEMORY_KB[idx],
      is_sample: index === 1,
    };
  });
}

/** Handles mocked full-suite submission grading requests. */
export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  if (
    typeof rawBody !== 'object' ||
    rawBody === null ||
    Array.isArray(rawBody)
  ) {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const body = rawBody as Record<string, unknown>;

  if (typeof body.language !== 'string' || !VALID_LANGUAGES.has(body.language)) {
    return Response.json({ error: 'Invalid language' }, { status: 400 });
  }

  if (typeof body.code !== 'string') {
    return Response.json({ error: 'Code must be a string' }, { status: 400 });
  }

  if (Buffer.byteLength(body.code, 'utf8') > MAX_CODE_SIZE_BYTES) {
    return Response.json(
      { error: 'Code exceeds 50 KB limit' },
      { status: 400 }
    );
  }

  if (
    typeof body.problem_slug !== 'string' ||
    body.problem_slug.trim().length === 0
  ) {
    return Response.json(
      { error: 'problem_slug must be a non-empty string' },
      { status: 400 }
    );
  }

  await new Promise((r) => setTimeout(r, 1000));

  const mode = detectMockMode(body.code);

  if (mode === 'ce') {
    const ceResult: SubmissionResult = {
      verdict: 'compile_error',
      compile_output: "main.cpp:3:5: error: expected ';' before '}' token",
      stdout: null,
      stderr: null,
      results: [],
    };
    return Response.json(ceResult);
  }

  const results = buildMockResults(mode);
  const verdict =
    results.find((item) => item.verdict !== 'accepted')?.verdict ?? 'accepted';

  const result: SubmissionResult = {
    verdict,
    compile_output: null,
    stdout: null,
    stderr: mode === 're' ? 'Segmentation fault (core dumped)' : null,
    results,
  };

  return Response.json(result);
}
