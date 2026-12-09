'use client';

import { useId } from 'react';
import { Textarea } from '@/components/ui/textarea';

export interface CustomInputProps {
  value: string;
  onChange: (v: string) => void;
}

/** Controlled monospace textarea for custom stdin input. */
export function CustomInput({ value, onChange }: CustomInputProps) {
  const id = useId();

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        Custom input
      </label>
      <Textarea
        id={id}
        rows={4}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Custom input"
        className="font-mono"
      />
    </div>
  );
}
