import Link from 'next/link';
import { DifficultyBadge } from '@/components/problems/DifficultyBadge';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import type { ProblemListItem } from '@/types/problem';

export interface ProblemTableProps {
  problems: ProblemListItem[];
}

const YEAR_LABELS: Record<number, string> = {
  2: '2nd',
  3: '3rd',
  4: '4th',
};

/** Displays the filtered problems list in a shadcn table with links to each problem. */
export function ProblemTable({ problems }: ProblemTableProps) {
  if (problems.length === 0) {
    return (
      <div className="rounded-lg border p-8 text-center text-sm text-muted-foreground">
        No problems match your filters.
      </div>
    );
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Difficulty</TableHead>
            <TableHead>Tracks</TableHead>
            <TableHead>Topics</TableHead>
            <TableHead>Years</TableHead>
            <TableHead className="text-right">Score</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {problems.map((problem) => (
            <TableRow key={problem.slug}>
              <TableCell>
                <Link
                  href={`/practice/${problem.slug}`}
                  className="font-medium hover:underline"
                >
                  {problem.name}
                </Link>
              </TableCell>
              <TableCell>
                <DifficultyBadge difficulty={problem.difficulty_name} />
              </TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {problem.tracks.map((track) => (
                    <Badge key={track} variant="secondary">
                      {track}
                    </Badge>
                  ))}
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-wrap gap-1">
                  {problem.topics.map((topic) => (
                    <Badge key={topic} variant="outline">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </TableCell>
              <TableCell className="text-muted-foreground">
                {problem.year_tags.length > 0
                  ? problem.year_tags
                      .map((year) => YEAR_LABELS[year] ?? String(year))
                      .join(', ')
                  : '—'}
              </TableCell>
              <TableCell className="text-right font-mono">
                {problem.max_score}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
