'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  runCode,
  submitCode,
  type RunRequest,
  type SubmitRequest,
} from '@/lib/judgeApi';
import type { SubmissionResult } from '@/types/submission';

export type SubmissionStatus = 'idle' | 'running' | 'done' | 'error';
export type SubmissionAction = 'run' | 'submit' | null;

export interface UseSubmissionResult {
  status: SubmissionStatus;
  action: SubmissionAction;
  result: SubmissionResult | null;
  error: string | null;
  run: (req: RunRequest) => Promise<void>;
  submit: (req: SubmitRequest) => Promise<void>;
  reset: () => void;
}

/** Manages run/submit execution state, concurrency guard, and stale-response cancellation. */
export function useSubmission(): UseSubmissionResult {
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [action, setAction] = useState<SubmissionAction>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isRunningRef = useRef(false);
  const requestCounterRef = useRef(0);

  useEffect(() => {
    return () => {
      requestCounterRef.current += 1;
      isRunningRef.current = false;
    };
  }, []);

  const execute = useCallback(
    async (
      nextAction: Exclude<SubmissionAction, null>,
      fn: () => Promise<SubmissionResult>
    ) => {
      if (isRunningRef.current) {
        return;
      }

      isRunningRef.current = true;
      requestCounterRef.current += 1;
      const requestId = requestCounterRef.current;

      setStatus('running');
      setAction(nextAction);
      setResult(null);
      setError(null);

      try {
        const data = await fn();
        if (requestCounterRef.current !== requestId) {
          return;
        }
        isRunningRef.current = false;
        setResult(data);
        setStatus('done');
      } catch (err) {
        if (requestCounterRef.current !== requestId) {
          return;
        }
        isRunningRef.current = false;
        setError(
          err instanceof Error && err.message
            ? err.message
            : 'Something went wrong'
        );
        setStatus('error');
      }
    },
    []
  );

  const run = useCallback(
    (req: RunRequest) => execute('run', () => runCode(req)),
    [execute]
  );

  const submit = useCallback(
    (req: SubmitRequest) => execute('submit', () => submitCode(req)),
    [execute]
  );

  const reset = useCallback(() => {
    requestCounterRef.current += 1;
    isRunningRef.current = false;
    setStatus('idle');
    setAction(null);
    setResult(null);
    setError(null);
  }, []);

  return {
    status,
    action,
    result,
    error,
    run,
    submit,
    reset,
  };
}
