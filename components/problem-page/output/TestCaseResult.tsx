import { VerdictBadge } from '@/components/problem-page/output/VerdictBadge';
import { Badge } from '@/components/ui/badge';
import type { TestResult } from '@/types/submission';

export interface TestCaseResultProps {
  result: TestResult;
}

/** Single test-case execution row showing index, sample tag, verdict, time, and memory. */
export function TestCaseResult({ result }: TestCaseResultProps) {
  const timeText = result.time_ms !== null ? `${result.time_ms} ms` : '—';
  const memoryText =
    result.memory_kb !== null
      ? `${(result.memory_kb / 1024).toFixed(1)} MB`
      : '—';

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded border p-2 text-sm">
      <div className="flex items-center gap-2">
        <span>Test case {result.index}</span>
        {result.is_sample && <Badge variant="secondary">Sample</Badge>}
      </div>
      <div className="flex items-center gap-3">
        <VerdictBadge verdict={result.verdict} />
        <span className="font-mono text-xs text-muted-foreground">
          {timeText}
        </span>
        <span className="font-mono text-xs text-muted-foreground">
          {memoryText}
        </span>
      </div>
    </div>
  );
}
