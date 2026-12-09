'use client';

import { Button } from '@/components/ui/button';
import { LANGUAGES } from '@/lib/languages';
import type { LanguageKey } from '@/types/problem';

export interface EditorToolbarProps {
  language: LanguageKey;
  onLanguageChange: (l: LanguageKey) => void;
  fontSize: number;
  onFontSizeChange: (n: number) => void;
  theme: 'vs-dark' | 'light';
  onThemeChange: (t: 'vs-dark' | 'light') => void;
  onReset: () => void;
}

const LANGUAGE_KEYS = Object.keys(LANGUAGES).filter(
  (key): key is LanguageKey => key in LANGUAGES
);

/** Toolbar controls for language selection, font size, theme, and code reset. */
export function EditorToolbar({
  language,
  onLanguageChange,
  fontSize,
  onFontSizeChange,
  theme,
  onThemeChange,
  onReset,
}: EditorToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <select
        aria-label="Language"
        value={language}
        onChange={(event) => {
          const selected = LANGUAGE_KEYS.find(
            (key) => key === event.target.value
          );
          if (selected) {
            onLanguageChange(selected);
          }
        }}
        className="h-7 rounded-lg border border-input bg-transparent px-2 text-sm text-foreground outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        {LANGUAGE_KEYS.map((key) => (
          <option key={key} value={key}>
            {LANGUAGES[key].label}
          </option>
        ))}
      </select>

      <Button
        type="button"
        variant="outline"
        size="sm"
        aria-label="Decrease font size"
        disabled={fontSize <= 12}
        onClick={() => onFontSizeChange(Math.max(12, fontSize - 2))}
      >
        A-
      </Button>

      <Button
        type="button"
        variant="outline"
        size="sm"
        aria-label="Increase font size"
        disabled={fontSize >= 22}
        onClick={() => onFontSizeChange(Math.min(22, fontSize + 2))}
      >
        A+
      </Button>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() =>
          onThemeChange(theme === 'vs-dark' ? 'light' : 'vs-dark')
        }
      >
        {theme === 'vs-dark' ? 'Light' : 'Dark'}
      </Button>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => {
          if (
            window.confirm('Reset to starter code? Your changes will be lost.')
          ) {
            onReset();
          }
        }}
      >
        Reset
      </Button>
    </div>
  );
}
