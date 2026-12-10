'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './StatusSelect.module.css';

export interface StatusSelectProps {
  value?: 'draft' | 'in_progress' | 'completed' | 'cancelled';
  onChange?: (status: string) => void;
  className?: string;
}

export function StatusSelect({ value = 'in_progress', onChange, className }: StatusSelectProps) {
  const [val, setVal] = useState(value);
  return (
    <select
      className={cn(styles.select, styles[val], className)}
      value={val}
      onChange={(e) => {
        setVal(e.target.value as any);
        onChange?.(e.target.value);
      }}
    >
      <option value="draft">● Draft</option>
      <option value="in_progress">● In Progress</option>
      <option value="completed">● Completed</option>
      <option value="cancelled">● Cancelled</option>
    </select>
  );
}
