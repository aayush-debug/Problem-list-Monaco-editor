import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { DifficultyBadge } from '@/components/problems/DifficultyBadge';
import { formatTimeLimit } from '@/lib/limits';
import type { Difficulty, LanguageKey, ProblemDetail } from '@/types/problem';

export interface StatementPanelProps {
  problem: ProblemDetail;
  language: LanguageKey;
}

const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
};

const YEAR_LABELS: Record<number, string> = {
  2: '2nd',
  3: '3rd',
  4: '4th',
};

const markdownComponents: Components = {
  p: ({ children }) => <p className="mb-3 leading-relaxed">{children}</p>,
  ul: ({ children }) => (
    <ul className="mb-3 list-disc space-y-1 pl-6">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-3 list-decimal space-y-1 pl-6">{children}</ol>
  ),
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  h1: ({ children }) => (
    <h1 className="mt-5 mb-2 text-xl font-bold">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="mt-4 mb-2 text-lg font-semibold">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-3 mb-1.5 text-base font-semibold">{children}</h3>
  ),
  code: ({ children }) => (
    <code className="rounded bg-muted px-1 font-mono text-sm">{children}</code>
  ),
  pre: ({ children }) => (
    <pre className="my-3 overflow-x-auto rounded bg-muted p-3 font-mono text-sm [&_code]:bg-transparent [&_code]:p-0">
      {children}
    </pre>
  ),
};

/** Displays a problem's statement, limits, constraints, and sample test cases. */
export function StatementPanel({ problem, language }: StatementPanelProps) {
  const yearsText = problem.year_tags
    .map((year) => YEAR_LABELS[year] ?? String(year))
    .join(', ');

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-bold">{problem.title}</h1>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
          <DifficultyBadge difficulty={DIFFICULTY_LABELS[problem.difficulty]} />
          <span>Score: {problem.max_score}</span>
          <span>
            Time limit: {formatTimeLimit(problem.time_limit_ms, language)}
          </span>
          <span>Memory: {problem.memory_limit_mb} MB</span>
          {yearsText.length > 0 && <span>Years: {yearsText}</span>}
        </div>
      </div>

      <div className="text-sm">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={markdownComponents}
        >
          {problem.statement_md}
        </ReactMarkdown>
      </div>

      {problem.constraints_md !== null && (
        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold">Constraints</h2>
          <div className="text-sm">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={markdownComponents}
            >
              {problem.constraints_md}
            </ReactMarkdown>
          </div>
        </section>
      )}

      {problem.samples.map((sample, index) => {
        const sampleNumber = index + 1;
        return (
          <section key={sampleNumber} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <h3 className="text-sm font-semibold">
                Sample Input {sampleNumber}
              </h3>
              <pre className="overflow-x-auto whitespace-pre rounded bg-muted p-3 font-mono text-sm">
                {sample.input}
              </pre>
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="text-sm font-semibold">
                Sample Output {sampleNumber}
              </h3>
              <pre className="overflow-x-auto whitespace-pre rounded bg-muted p-3 font-mono text-sm">
                {sample.expected_output}
              </pre>
            </div>
          </section>
        );
      })}
    </div>
  );
}
