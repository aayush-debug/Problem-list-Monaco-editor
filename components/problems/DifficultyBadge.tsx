import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export interface DifficultyBadgeProps {
  difficulty: string;
}

const DIFFICULTY_STYLES: Record<string, string> = {
  easy: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
  medium:
    'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300',
  hard: 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-300',
};

/** Color-coded badge for Easy, Medium, or Hard problem difficulty. */
export function DifficultyBadge({ difficulty }: DifficultyBadgeProps) {
  const normalized = difficulty.toLowerCase();
  const label =
    normalized.length > 0
      ? normalized.charAt(0).toUpperCase() + normalized.slice(1)
      : difficulty;

  return (
    <Badge
      variant="outline"
      className={cn(DIFFICULTY_STYLES[normalized] ?? '')}
    >
      {label}
    </Badge>
  );
}
