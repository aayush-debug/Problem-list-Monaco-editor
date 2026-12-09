'use client';

import dynamic from 'next/dynamic';
import { LANGUAGES } from '@/lib/languages';
import type { LanguageKey } from '@/types/problem';

const Editor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <div className="p-4 text-sm text-muted-foreground">Loading editor...</div>
  ),
});

export interface CodeEditorProps {
  language: LanguageKey;
  value: string;
  onChange: (value: string) => void;
  fontSize: number;
  theme: 'vs-dark' | 'light';
  readOnly?: boolean;
}

/** Client-only Monaco code editor filling its parent container. */
export function CodeEditor({
  language,
  value,
  onChange,
  fontSize,
  theme,
  readOnly,
}: CodeEditorProps) {
  return (
    <div className="h-full w-full">
      <Editor
        height="100%"
        language={LANGUAGES[language].monacoId}
        value={value}
        theme={theme}
        onChange={(v) => onChange(v ?? '')}
        options={{
          minimap: { enabled: false },
          fontSize,
          automaticLayout: true,
          scrollBeyondLastLine: false,
          tabSize: 4,
          readOnly: readOnly ?? false,
        }}
      />
    </div>
  );
}
