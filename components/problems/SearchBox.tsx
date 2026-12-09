'use client';

import { useEffect, useRef, useState } from 'react';
import { Input } from '@/components/ui/input';

export interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
}

/** Debounced search input that syncs with external filter resets. */
export function SearchBox({ value, onChange }: SearchBoxProps) {
  const [text, setText] = useState(value);
  const [prevValue, setPrevValue] = useState(value);
  const onChangeRef = useRef(onChange);

  if (prevValue !== value) {
    setPrevValue(value);
    setText(value);
  }

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (text === value) return;

    const timer = setTimeout(() => {
      onChangeRef.current(text);
    }, 400);

    return () => {
      clearTimeout(timer);
    };
  }, [text, value]);

  return (
    <Input
      type="search"
      value={text}
      onChange={(event) => setText(event.target.value)}
      placeholder="Search problems..."
      aria-label="Search problems"
      className="w-full sm:max-w-xs"
    />
  );
}
