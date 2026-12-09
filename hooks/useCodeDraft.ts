'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { LanguageKey } from '@/types/problem';

export interface UseCodeDraftResult {
  code: string;
  setCode: (value: string) => void;
  resetCode: () => void;
}

/** Manages per-problem, per-language code drafts in localStorage without SSR mismatch. */
export function useCodeDraft(
  slug: string,
  language: LanguageKey,
  initialCode: string
): UseCodeDraftResult {
  const storageKey = `dsa:draft:${slug}:${language}`;
  const [code, setCodeState] = useState<string>(initialCode);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const shouldSaveRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    shouldSaveRef.current = false;

    queueMicrotask(() => {
      if (cancelled) return;
      let nextCode = initialCode;

      try {
        const saved = window.localStorage.getItem(storageKey);
        if (saved !== null && saved.length > 0) {
          nextCode = saved;
        }
      } catch {
        // Ignore localStorage access errors.
      }

      setCodeState(nextCode);
      setLoadedKey(storageKey);
    });

    return () => {
      cancelled = true;
    };
  }, [slug, language, initialCode, storageKey]);

  useEffect(() => {
    if (loadedKey !== storageKey || !shouldSaveRef.current) {
      return;
    }

    const timer = setTimeout(() => {
      try {
        window.localStorage.setItem(storageKey, code);
      } catch {
        // Ignore localStorage access errors.
      }
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [code, loadedKey, storageKey]);

  const setCode = useCallback((value: string) => {
    shouldSaveRef.current = true;
    setCodeState(value);
  }, []);

  const resetCode = useCallback(() => {
    shouldSaveRef.current = false;
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // Ignore localStorage access errors.
    }
    setCodeState(initialCode);
  }, [initialCode, storageKey]);

  return { code, setCode, resetCode };
}
