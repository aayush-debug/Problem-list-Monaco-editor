export type Difficulty = 'easy' | 'medium' | 'hard';
export type ProblemStatus = 'solved' | 'attempted' | 'unsolved';
export type LanguageKey = 'c' | 'cpp' | 'java' | 'python';

export interface ProblemListItem {
  slug: string;
  name: string;
  difficulty_name: string;
  max_score: number;
  tracks: string[];
  topics: string[];
  year_tags: number[];
  solved_count: number;
  total_count: number;
  success_ratio: number;
  status: ProblemStatus;
}

export interface ProblemListResponse {
  total: number;
  models: ProblemListItem[];
}

export interface ProblemDetail {
  slug: string;
  title: string;
  statement_md: string;
  constraints_md: string | null;
  difficulty: Difficulty;
  max_score: number;
  time_limit_ms: number;
  memory_limit_mb: number;
  year_tags: number[];
  samples: { input: string; expected_output: string }[];
  starter_code: Partial<Record<LanguageKey, string>>;
}
