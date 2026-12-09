'use client';

import { VerdictBadge } from '@/components/problem-page/output/VerdictBadge';
import type { LocalSubmission } from '@/hooks/useLocalSubmissions';
import { LANGUAGES } from '@/lib/languages';

export interface SubmissionsTabProps {
  submissions: LocalSubmission[];
}

/** Displays local submission history entries with timestamp, language, and verdict. */
export function SubmissionsTab({ submissions }: SubmissionsTabProps) {
  if (submissions.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">No submissions yet.</p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {submissions.map((item, index) => (
        <li
          key={`${item.id}-${index}`}
          className="flex flex-wrap items-center justify-between gap-2 rounded border p-2 text-sm"
        >
          <span className="text-xs text-muted-foreground">
            {new Date(item.at).toLocaleString()}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium">
              {LANGUAGES[item.language].label}
            </span>
            <VerdictBadge verdict={item.verdict} />
          </div>
        </li>
      ))}
    </ul>
  );
}
