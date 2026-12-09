import type { LanguageKey } from '@/types/problem';
import type { SubmissionResult } from '@/types/submission';

// TODO Day 5: switch these to Mokssha's real endpoints
const RUN_URL = '/api/mock/run';
const SUBMIT_URL = '/api/mock/submit';

export interface RunRequest {
  language: LanguageKey;
  code: string;
  stdin: string;
  problem_slug?: string;
}

export interface SubmitRequest {
  language: LanguageKey;
  code: string;
  problem_slug: string;
  mode: 'practice' | 'contest';
  contest_id: string | null;
}

async function postJson<T>(
  url: string,
  body: unknown,
  timeoutMs = 30000
): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    let res: Response;
    try {
      res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
      });
    } catch (err) {
      if (
        controller.signal.aborted ||
        (err instanceof Error && err.name === 'AbortError')
      ) {
        throw new Error('The request timed out. Please try again.');
      }
      throw new Error('Could not reach the server. Check your connection.');
    }

    if (!res.ok) {
      let errorMessage: string | null = null;
      try {
        const errorBody: unknown = await res.json();
        if (
          typeof errorBody === 'object' &&
          errorBody !== null &&
          'error' in errorBody &&
          typeof errorBody.error === 'string' &&
          errorBody.error.length > 0
        ) {
          errorMessage = errorBody.error;
        }
      } catch {
        // Ignore non-JSON error responses.
      }
      throw new Error(errorMessage ?? `Request failed (${res.status})`);
    }

    try {
      return (await res.json()) as T;
    } catch (err) {
      if (
        controller.signal.aborted ||
        (err instanceof Error && err.name === 'AbortError')
      ) {
        throw new Error('The request timed out. Please try again.');
      }
      throw new Error(`Request failed (${res.status})`);
    }
  } finally {
    clearTimeout(timeoutId);
  }
}

/** Sends a custom-input code run request to the judge endpoint. */
export function runCode(req: RunRequest): Promise<SubmissionResult> {
  return postJson<SubmissionResult>(RUN_URL, req);
}

/** Sends a problem submission request to the judge endpoint. */
export function submitCode(req: SubmitRequest): Promise<SubmissionResult> {
  return postJson<SubmissionResult>(SUBMIT_URL, req);
}
