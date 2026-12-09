import type { LanguageKey } from '@/types/problem';

// Follows HackerRank's execution environment page (committee decision). Base limit = C/C++.
export const LANGUAGE_TIME_MULTIPLIER: Record<LanguageKey, number> = {
  c: 1,
  cpp: 1,
  java: 2,
  python: 5,
};

export const MAX_CODE_SIZE_BYTES = 50 * 1024;

export interface RunLimits {
  cpuTimeSeconds: number;
  wallTimeSeconds: number;
  memoryLimitKb: number;
}

// Values map to Judge0 fields cpu_time_limit, wall_time_limit (seconds) and memory_limit (KB). Judge0's server maximums must be at least these values.
export function getRunLimits(
  problem: { time_limit_ms: number; memory_limit_mb: number },
  language: LanguageKey
): RunLimits {
  const cpuTimeSeconds =
    (problem.time_limit_ms * LANGUAGE_TIME_MULTIPLIER[language]) / 1000;
  return {
    cpuTimeSeconds,
    wallTimeSeconds: cpuTimeSeconds * 2,
    memoryLimitKb: problem.memory_limit_mb * 1024,
  };
}

/** Formats a base millisecond time limit for the given language in seconds. */
export function formatTimeLimit(
  timeLimitMs: number,
  language: LanguageKey
): string {
  const seconds = (timeLimitMs * LANGUAGE_TIME_MULTIPLIER[language]) / 1000;
  const rounded = Math.round(seconds * 10) / 10;
  return `${rounded} ${rounded === 1 ? 'second' : 'seconds'}`;
}
