'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './InlineCheckboxGroup.module.css';

export type CheckboxOption = string | { id?: string; label?: string; value?: string };

export interface InlineCheckboxGroupProps {
  options: (string | { id?: string; label?: string; value?: string })[];
  selected?: string[];
  onChange?: (selected: string[]) => void;
  className?: string;
}

export function InlineCheckboxGroup({ options = [], selected = [], onChange, className }: InlineCheckboxGroupProps) {
  const [checked, setChecked] = useState<string[]>(selected);
  const toggle = (optVal: string) => {
    const next = checked.includes(optVal) ? checked.filter((o) => o !== optVal) : [...checked, optVal];
    setChecked(next);
    onChange?.(next);
  };
  return (
    <div className={cn(styles.group, className)}>
      {options.map((opt, idx) => {
        const val = typeof opt === 'string' ? opt : (opt.value || opt.id || opt.label || String(idx));
        const labelText = typeof opt === 'string' ? opt : (opt.label || opt.value || opt.id || String(idx));
        return (
          <label key={`icg-${val}-${idx}`} className={styles.item}>
            <input
              type="checkbox"
              checked={checked.includes(val)}
              onChange={() => toggle(val)}
              className={styles.checkbox}
            />
            <span className={styles.text}>{labelText}</span>
          </label>
        );
      })}
    </div>
  );
}
