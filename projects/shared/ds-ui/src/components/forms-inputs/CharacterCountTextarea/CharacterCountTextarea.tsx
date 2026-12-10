'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './CharacterCountTextarea.module.css';

export interface CharacterCountTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  maxLength: number;
  label?: string;
}

export function CharacterCountTextarea({ maxLength, label, className, ...props }: CharacterCountTextareaProps) {
  const [val, setVal] = useState(String(props.value || ''));
  const remaining = maxLength - val.length;
  return (
    <div className={cn(styles.wrapper, className)}>
      {label && <label className={styles.label}>{label}</label>}
      <textarea
        className={styles.textarea}
        maxLength={maxLength}
        value={val}
        onChange={(e) => {
          setVal(e.target.value);
          props.onChange?.(e);
        }}
        {...props}
      />
      <span className={cn(styles.counter, remaining <= 10 && styles.warning)}>
        {val.length} / {maxLength}
      </span>
    </div>
  );
}
