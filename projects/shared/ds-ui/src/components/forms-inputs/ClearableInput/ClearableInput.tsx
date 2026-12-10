'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './ClearableInput.module.css';

export interface ClearableInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  onClear?: () => void;
}

export function ClearableInput({ label, onClear, className, ...props }: ClearableInputProps) {
  const [val, setVal] = useState(props.value || '');
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVal(e.target.value);
    props.onChange?.(e);
  };
  const handleClear = () => {
    setVal('');
    onClear?.();
  };
  return (
    <div className={cn(styles.wrapper, className)}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.row}>
        <input className={styles.input} {...props} value={val} onChange={handleChange} />
        {val && (
          <button type="button" className={styles.clearBtn} onClick={handleClear} aria-label="Clear input">✕</button>
        )}
      </div>
    </div>
  );
}
