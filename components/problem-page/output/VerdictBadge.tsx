import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { VERDICT_LABELS } from '@/lib/verdicts';
import type { VerdictKey } from '@/types/submission';

export interface VerdictBadgeProps {
  verdict: VerdictKey;
  size?: 'sm' | 'lg';
}

const VERDICT_CLASSES: Record<VerdictKey, string> = {
  accepted:
    'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
  wrong_answer:
    'border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300',
  time_limit:
    'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300',
  compile_error:
    'border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-800 dark:bg-orange-950 dark:text-orange-300',
  runtime_error:
    'border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300',
  internal_error:
    'border-zinc-200 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300',
  pending:
    'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300',
};

/** Color-coded badge rendering a submission or test-case verdict. */
export function VerdictBadge({ verdict, size = 'sm' }: VerdictBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        VERDICT_CLASSES[verdict],
        size === 'lg' && 'h-auto px-3 py-1 text-base'
      )}
    >
      {VERDICT_LABELS[verdict]}
    </Badge>
  );
}
