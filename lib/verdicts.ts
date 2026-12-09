import type { VerdictKey } from '@/types/submission';

const JUDGE0_STATUS_TO_VERDICT = new Map<number, VerdictKey>([
  [1, 'pending'],
  [2, 'pending'],
  [3, 'accepted'],
  [4, 'wrong_answer'],
  [5, 'time_limit'],
  [6, 'compile_error'],
  [7, 'runtime_error'],
  [8, 'runtime_error'],
  [9, 'runtime_error'],
  [10, 'runtime_error'],
  [11, 'runtime_error'],
  [12, 'runtime_error'],
  [13, 'internal_error'],
  [14, 'internal_error'],
]);

/** Maps a Judge0 status ID to the corresponding platform verdict key. */
export function judge0StatusToVerdict(id: number): VerdictKey {
  return JUDGE0_STATUS_TO_VERDICT.get(id) ?? 'internal_error';
}

export const VERDICT_LABELS: Record<VerdictKey, string> = {
  accepted: 'Accepted',
  wrong_answer: 'Wrong Answer',
  time_limit: 'Time Limit Exceeded',
  compile_error: 'Compilation Error',
  runtime_error: 'Runtime Error',
  internal_error: 'Internal Error',
  pending: 'Running...',
};
