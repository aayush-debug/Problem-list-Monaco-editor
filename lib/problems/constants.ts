import type { Difficulty } from '@/types/problem';

export const PAGE_SIZE = 20;

export const TRACK_OPTIONS: { slug: string; label: string }[] = [
  { slug: 'algorithms', label: 'Algorithms' },
  { slug: 'data-structures', label: 'Data Structures' },
  { slug: 'mathematics', label: 'Mathematics' },
  { slug: 'ai', label: 'Artificial Intelligence' },
  { slug: 'c', label: 'C' },
  { slug: 'cpp', label: 'C++' },
  { slug: 'java', label: 'Java' },
  { slug: 'python', label: 'Python' },
  { slug: 'sql', label: 'SQL' },
];

export const TOPIC_OPTIONS: { slug: string; label: string }[] = [
  { slug: 'arrays', label: 'Arrays' },
  { slug: 'strings', label: 'Strings' },
  { slug: 'sorting', label: 'Sorting' },
  { slug: 'implementation', label: 'Implementation' },
  { slug: 'linked-lists', label: 'Linked Lists' },
  { slug: 'stacks', label: 'Stacks' },
  { slug: 'queues', label: 'Queues' },
  { slug: 'heap', label: 'Heap' },
  { slug: 'greedy', label: 'Greedy' },
  { slug: 'searching', label: 'Searching' },
  { slug: 'recursion', label: 'Recursion' },
  { slug: 'dp-basic', label: 'Dynamic Programming (Basic)' },
  { slug: 'graphs', label: 'Graphs (BFS/DFS)' },
  { slug: 'trees', label: 'Trees' },
  { slug: 'bst', label: 'Binary Search Trees' },
  { slug: 'sql-select', label: 'SQL: Select/Filtering' },
  { slug: 'sql-aggregation', label: 'SQL: Aggregation' },
  { slug: 'sql-joins', label: 'SQL: Joins' },
  { slug: 'sql-subqueries', label: 'SQL: Subqueries' },
];

export const YEAR_OPTIONS: { value: number; label: string }[] = [
  { value: 2, label: '2nd Year' },
  { value: 3, label: '3rd Year' },
  { value: 4, label: '4th Year' },
];

export const DIFFICULTY_OPTIONS: { value: Difficulty; label: string }[] = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

export const SORT_OPTIONS: { value: 'newest' | 'title'; label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'title', label: 'Title (A-Z)' },
];
