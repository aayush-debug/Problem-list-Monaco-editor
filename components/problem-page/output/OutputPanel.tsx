'use client';

import { useEffect, useState } from 'react';
import { CustomInput } from '@/components/problem-page/output/CustomInput';
import { TestCaseResult } from '@/components/problem-page/output/TestCaseResult';
import { VerdictBadge } from '@/components/problem-page/output/VerdictBadge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { SubmissionAction, SubmissionStatus } from '@/hooks/useSubmission';
import type { SubmissionResult } from '@/types/submission';

export interface OutputPanelProps {
  status: SubmissionStatus;
  action: SubmissionAction;
  result: SubmissionResult | null;
  error: string | null;
  customInput: string;
  onCustomInputChange: (v: string) => void;
}

type OutputTab = 'tests' | 'custom';

const MAX_OUTPUT_CHARS = 10000;
const PRE_CLASS =
  'bg-muted rounded p-3 text-sm font-mono whitespace-pre-wrap break-words max-h-64 overflow-auto';

function formatOutputText(text: string): string {
  if (text.length <= MAX_OUTPUT_CHARS) {
    return text;
  }
  return `${text.slice(0, MAX_OUTPUT_CHARS)}\n(output truncated)`;
}

function OutputSection({ title, text }: { title: string; text: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <h3 className="text-sm font-semibold">{title}</h3>
      <pre className={PRE_CLASS}>{formatOutputText(text)}</pre>
    </div>
  );
}

/** Tabbed panel showing submission test results and custom-input run output. */
export function OutputPanel({
  status,
  action,
  result,
  error,
  customInput,
  onCustomInputChange,
}: OutputPanelProps) {
  const [activeTab, setActiveTab] = useState<OutputTab>('tests');

  useEffect(() => {
    if (action !== 'submit' && action !== 'run') {
      return;
    }

    let cancelled = false;
    const nextTab: OutputTab = action === 'submit' ? 'tests' : 'custom';
    queueMicrotask(() => {
      if (!cancelled) {
        setActiveTab(nextTab);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [action]);

  const passedCount = result
    ? result.results.filter((item) => item.verdict === 'accepted').length
    : 0;
  const totalCount = result ? result.results.length : 0;

  return (
    <Tabs
      value={activeTab}
      onValueChange={(nextValue) => {
        if (nextValue === 'tests' || nextValue === 'custom') {
          setActiveTab(nextValue);
        }
      }}
    >
      <TabsList>
        <TabsTrigger value="tests">Test Results</TabsTrigger>
        <TabsTrigger value="custom">Custom Run</TabsTrigger>
      </TabsList>

      <TabsContent value="tests" className="flex flex-col gap-3 pt-2">
        {(status === 'idle' || action !== 'submit') && (
          <p className="text-sm text-muted-foreground">
            Submit your code to see results here.
          </p>
        )}

        {status === 'running' && action === 'submit' && (
          <p className="text-sm text-muted-foreground">Running your code...</p>
        )}

        {status === 'error' && action === 'submit' && (
          <div
            role="alert"
            className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300"
          >
            {error}
          </div>
        )}

        {status === 'done' && action === 'submit' && result && (
          <div className="flex flex-col gap-3">
            <div>
              <VerdictBadge verdict={result.verdict} size="lg" />
            </div>
            <p className="text-sm text-muted-foreground">
              {passedCount} / {totalCount} test cases passed
            </p>
            {result.compile_output !== null && (
              <OutputSection
                title="Compiler output"
                text={result.compile_output}
              />
            )}
            {result.stderr !== null && (
              <OutputSection title="Error output" text={result.stderr} />
            )}
            <div className="flex flex-col gap-2">
              {result.results.map((item) => (
                <TestCaseResult key={item.index} result={item} />
              ))}
            </div>
          </div>
        )}
      </TabsContent>

      <TabsContent value="custom" className="flex flex-col gap-3 pt-2">
        <CustomInput value={customInput} onChange={onCustomInputChange} />

        {status === 'running' && action === 'run' && (
          <p className="text-sm text-muted-foreground">Running...</p>
        )}

        {status === 'error' && action === 'run' && (
          <div
            role="alert"
            className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300"
          >
            {error}
          </div>
        )}

        {status === 'done' && action === 'run' && result && (
          <div className="flex flex-col gap-3">
            <div>
              <VerdictBadge verdict={result.verdict} />
            </div>
            <OutputSection
              title="Output"
              text={
                result.stdout && result.stdout.length > 0
                  ? result.stdout
                  : '(no output)'
              }
            />
            {result.compile_output !== null && (
              <OutputSection
                title="Compiler output"
                text={result.compile_output}
              />
            )}
            {result.stderr !== null && (
              <OutputSection title="Error output" text={result.stderr} />
            )}
          </div>
        )}
      </TabsContent>
    </Tabs>
  );
}
