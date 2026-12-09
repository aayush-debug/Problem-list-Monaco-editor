import type { LanguageKey } from '@/types/problem';

// TODO: verify judge0Id values with GET /languages on our Judge0 server
export const LANGUAGES: Record<
  LanguageKey,
  { label: string; monacoId: string; judge0Id: number; extension: string }
> = {
  c: { label: 'C', monacoId: 'c', judge0Id: 50, extension: 'c' },
  cpp: { label: 'C++', monacoId: 'cpp', judge0Id: 54, extension: 'cpp' },
  java: { label: 'Java', monacoId: 'java', judge0Id: 62, extension: 'java' },
  python: { label: 'Python', monacoId: 'python', judge0Id: 71, extension: 'py' },
};
