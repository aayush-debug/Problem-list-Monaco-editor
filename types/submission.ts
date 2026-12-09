export type VerdictKey =
  | 'accepted'
  | 'wrong_answer'
  | 'time_limit'
  | 'compile_error'
  | 'runtime_error'
  | 'internal_error'
  | 'pending';

export interface TestResult {
  index: number;
  verdict: VerdictKey;
  time_ms: number | null;
  memory_kb: number | null;
  is_sample: boolean;
}

export interface SubmissionResult {
  verdict: VerdictKey;
  compile_output: string | null;
  stdout: string | null;
  stderr: string | null;
  results: TestResult[];
}
