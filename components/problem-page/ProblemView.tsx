'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { StatementPanel } from '@/components/problem-page/StatementPanel';
import { SubmissionsTab } from '@/components/problem-page/SubmissionsTab';
import { CodeEditor } from '@/components/problem-page/editor/CodeEditor';
import { EditorToolbar } from '@/components/problem-page/editor/EditorToolbar';
import { OutputPanel } from '@/components/problem-page/output/OutputPanel';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useCodeDraft } from '@/hooks/useCodeDraft';
import { useLocalSubmissions } from '@/hooks/useLocalSubmissions';
import { useSubmission } from '@/hooks/useSubmission';
import { MAX_CODE_SIZE_BYTES } from '@/lib/limits';
import { getStarterCode } from '@/lib/starterFallback';
import type { LanguageKey, ProblemDetail } from '@/types/problem';
import type { SubmissionResult } from '@/types/submission';

export interface ProblemViewProps {
  problem: ProblemDetail;
  mode: 'practice' | 'contest';
}

const LANGUAGE_KEY_MAP = new Map<string, LanguageKey>([
  ['c', 'c'],
  ['cpp', 'cpp'],
  ['java', 'java'],
  ['python', 'python'],
]);

/** Interactive split-pane problem statement and code editor workspace. */
export function ProblemView({ problem, mode }: ProblemViewProps) {
  const [language, setLanguage] = useState<LanguageKey>('cpp');
  const [fontSize, setFontSize] = useState<number>(14);
  const [theme, setTheme] = useState<'vs-dark' | 'light'>('vs-dark');
  const [mobileView, setMobileView] = useState<'problem' | 'code'>('problem');
  const [customInput, setCustomInput] = useState<string>(
    problem.samples[0]?.input ?? ''
  );
  const [localError, setLocalError] = useState<string | null>(null);
  const { status, action, result, error, run, submit } = useSubmission();
  const { submissions, add } = useLocalSubmissions(problem.slug);
  const lastRecordedResultRef = useRef<SubmissionResult | null>(null);

  useEffect(() => {
    if (
      status === 'done' &&
      action === 'submit' &&
      result !== null &&
      lastRecordedResultRef.current !== result
    ) {
      lastRecordedResultRef.current = result;
      add({ language, verdict: result.verdict });
    }
  }, [status, action, result, language, add]);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      try {
        const stored = window.localStorage.getItem('dsa:lang');
        const valid = stored ? LANGUAGE_KEY_MAP.get(stored) : undefined;
        if (valid) {
          setLanguage(valid);
        }
      } catch {
        // Ignore localStorage access errors.
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleLanguageChange = (nextLanguage: LanguageKey) => {
    setLanguage(nextLanguage);
    try {
      window.localStorage.setItem('dsa:lang', nextLanguage);
    } catch {
      // Ignore localStorage access errors.
    }
  };

  const initialCode = getStarterCode(problem.starter_code, language);
  const { code, setCode, resetCode } = useCodeDraft(
    problem.slug,
    language,
    initialCode
  );

  const validateCode = (): string | null => {
    if (code.trim().length === 0) {
      return 'Write some code first.';
    }
    if (new TextEncoder().encode(code).length > MAX_CODE_SIZE_BYTES) {
      return 'Your code is larger than 50 KB.';
    }
    return null;
  };

  const runWithValidation = (fn: () => Promise<void>) => {
    setLocalError(null);
    const validationError = validateCode();
    if (validationError) {
      setLocalError(validationError);
      return;
    }
    void fn();
  };

  const handleRun = () => {
    runWithValidation(() =>
      run({ language, code, stdin: customInput, problem_slug: problem.slug })
    );
  };

  const handleSubmit = () => {
    runWithValidation(() =>
      submit({
        language,
        code,
        problem_slug: problem.slug,
        mode,
        contest_id: null,
      })
    );
  };

  const isRunning = status === 'running';

  return (
    <div data-mode={mode} className="flex flex-col gap-4">
      <div>
        <Link
          href="/practice"
          className="text-sm text-muted-foreground hover:text-foreground hover:underline"
        >
          Back to problems
        </Link>
      </div>

      <div className="flex gap-2 md:hidden">
        <Button
          type="button"
          size="sm"
          variant={mobileView === 'problem' ? 'default' : 'outline'}
          onClick={() => setMobileView('problem')}
        >
          Problem
        </Button>
        <Button
          type="button"
          size="sm"
          variant={mobileView === 'code' ? 'default' : 'outline'}
          onClick={() => setMobileView('code')}
        >
          Code
        </Button>
      </div>

      <div className="md:grid md:grid-cols-2 md:gap-4">
        <div
          className={`${mobileView === 'problem' ? 'block' : 'hidden'} md:block md:max-h-[calc(100vh-8rem)] md:overflow-y-auto`}
        >
          <Tabs defaultValue="description">
            <TabsList>
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="submissions">Submissions</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="pt-3">
              <StatementPanel problem={problem} language={language} />
            </TabsContent>
            <TabsContent value="submissions" className="pt-3">
              <SubmissionsTab submissions={submissions} />
            </TabsContent>
          </Tabs>
        </div>

        <div
          className={`${mobileView === 'code' ? 'block' : 'hidden'} md:block md:max-h-[calc(100vh-8rem)] md:overflow-y-auto space-y-3`}
        >
          <EditorToolbar
            language={language}
            onLanguageChange={handleLanguageChange}
            fontSize={fontSize}
            onFontSizeChange={setFontSize}
            theme={theme}
            onThemeChange={setTheme}
            onReset={resetCode}
          />
          <div className="h-[40vh] md:h-[calc(100vh-26rem)] min-h-[240px] border rounded">
            <CodeEditor
              language={language}
              value={code}
              onChange={setCode}
              fontSize={fontSize}
              theme={theme}
            />
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={isRunning}
              onClick={handleRun}
            >
              {isRunning && action === 'run' ? 'Running...' : 'Run'}
            </Button>
            <Button
              type="button"
              disabled={isRunning}
              onClick={handleSubmit}
            >
              {isRunning && action === 'submit' ? 'Running...' : 'Submit'}
            </Button>
          </div>
          {localError && (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">
              {localError}
            </p>
          )}
          <OutputPanel
            status={status}
            action={action}
            result={result}
            error={error}
            customInput={customInput}
            onCustomInputChange={setCustomInput}
          />
        </div>
      </div>
    </div>
  );
}
