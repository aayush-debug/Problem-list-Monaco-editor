// MOCK ONLY. Does not run any code. Remove once the real judge is connected.

import { MAX_CODE_SIZE_BYTES } from '@/lib/limits';
import type { SubmissionResult } from '@/types/submission';

const VALID_LANGUAGES = new Set<string>(['c', 'cpp', 'java', 'python']);
const MAX_STDIN_CHARS = 10000;

type MockMode = 'ce' | 're' | 'tle' | 'wa' | 'success';

function detectMockMode(code: string): MockMode {
  if (code.includes('mock:ce')) return 'ce';
  if (code.includes('mock:re')) return 're';
  if (code.includes('mock:tle')) return 'tle';
  if (code.includes('mock:wa')) return 'wa';
  return 'success';
}

/** Handles mocked custom-input code execution requests. */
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

  if (typeof body.stdin !== 'string') {
    return Response.json({ error: 'stdin must be a string' }, { status: 400 });
  }

  if (body.stdin.length > MAX_STDIN_CHARS) {
    return Response.json(
      { error: 'stdin exceeds 10000 characters' },
      { status: 400 }
    );
  }

  await new Promise((r) => setTimeout(r, 1000));

  const mode = detectMockMode(body.code);

  const resultMap: Record<MockMode, SubmissionResult> = {
    ce: {
      verdict: 'compile_error',
      compile_output: "main.cpp:3:5: error: expected ';' before '}' token",
      stdout: null,
      stderr: null,
      results: [],
    },
    re: {
      verdict: 'runtime_error',
      compile_output: null,
      stdout: null,
      stderr: 'Segmentation fault (core dumped)',
      results: [],
    },
    tle: {
      verdict: 'time_limit',
      compile_output: null,
      stdout: null,
      stderr: null,
      results: [],
    },
    wa: {
      verdict: 'accepted',
      compile_output: null,
      stdout: `Mock output for input:\n${body.stdin.slice(0, 200)}`,
      stderr: null,
      results: [],
    },
    success: {
      verdict: 'accepted',
      compile_output: null,
      stdout: `Mock output for input:\n${body.stdin.slice(0, 200)}`,
      stderr: null,
      results: [],
    },
  };

  return Response.json(resultMap[mode]);
}
