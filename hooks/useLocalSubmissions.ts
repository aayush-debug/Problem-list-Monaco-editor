'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { LanguageKey } from '@/types/problem';
import type { VerdictKey } from '@/types/submission';

export interface LocalSubmission {
  id: string;
  at: string;
  language: LanguageKey;
  verdict: VerdictKey;
}

const VALID_LANGUAGES = new Set<string>(['c', 'cpp', 'java', 'python']);
const VALID_VERDICTS = new Set<string>([
  'accepted',
  'wrong_answer',
  'time_limit',
  'compile_error',
  'runtime_error',
  'internal_error',
  'pending',
]);
const MAX_LOCAL_SUBMISSIONS = 20;

function isLocalSubmission(item: unknown): item is LocalSubmission {
  return (
    typeof item === 'object' &&
    item !== null &&
    'id' in item &&
    typeof item.id === 'string' &&
    'at' in item &&
    typeof item.at === 'string' &&
    'language' in item &&
    typeof item.language === 'string' &&
    VALID_LANGUAGES.has(item.language) &&
    'verdict' in item &&
    typeof item.verdict === 'string' &&
    VALID_VERDICTS.has(item.verdict)
  );
}

// TODO: replace with real submissions from Supabase once Tejas's submissions table exists.
export function useLocalSubmissions(slug: string): {
  submissions: LocalSubmission[];
  add: (s: Omit<LocalSubmission, 'id' | 'at'>) => void;
} {
  const storageKey = `dsa:subs:${slug}`;
  const [submissions, setSubmissions] = useState<LocalSubmission[]>([]);
  const submissionsRef = useRef<LocalSubmission[]>([]);

  useEffect(() => {
    let cancelled = false;

    queueMicrotask(() => {
      if (cancelled) return;
      let loaded: LocalSubmission[] = [];

      try {
        const raw = window.localStorage.getItem(storageKey);
        if (raw) {
          const parsed: unknown = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            loaded = parsed
              .filter(isLocalSubmission)
              .slice(0, MAX_LOCAL_SUBMISSIONS);
          }
        }
      } catch {
        loaded = [];
      }

      submissionsRef.current = loaded;
      setSubmissions(loaded);
    });

    return () => {
      cancelled = true;
    };
  }, [storageKey]);

  const add = useCallback(
    (s: Omit<LocalSubmission, 'id' | 'at'>) => {
      const nextEntry: LocalSubmission = {
        id: Date.now().toString(),
        at: new Date().toISOString(),
        language: s.language,
        verdict: s.verdict,
      };
      const next = [nextEntry, ...submissionsRef.current].slice(
        0,
        MAX_LOCAL_SUBMISSIONS
      );
      submissionsRef.current = next;
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Ignore localStorage access errors.
      }
      setSubmissions(next);
    },
    [storageKey]
  );

  return { submissions, add };
}
