import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './CountPill.module.css';

export interface CountPillProps {
  label: string;
  count: number;
  className?: string;
}

export function CountPill({ label, count, className }: CountPillProps) {
  return (
    <div className={cn(styles.pill, className)}>
      <span className={styles.label}>{label}</span>
      <span className={styles.count}>{count}</span>
    </div>
  );
}
