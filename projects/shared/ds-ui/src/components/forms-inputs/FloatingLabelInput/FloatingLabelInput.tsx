'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './FloatingLabelInput.module.css';

export interface FloatingLabelInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function FloatingLabelInput({ label, value, defaultValue, className, ...props }: FloatingLabelInputProps) {
  const [val, setVal] = useState(value || defaultValue || '');
  return (
    <div className={cn(styles.wrapper, Boolean(val) && styles.hasVal, className)}>
      <input
        className={styles.input}
        value={val}
        onChange={(e) => setVal(e.target.value)}
        {...props}
      />
      <label className={styles.label}>{label}</label>
    </div>
  );
}
