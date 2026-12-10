import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './StatProgress.module.css';

export interface StatProgressProps {
  label: string;
  value: number; // 0 to 100
  displayValue?: string;
  className?: string;
}

export function StatProgress({
  label,
  value,
  displayValue,
  className,
}: StatProgressProps) {
  const clamped = Math.min(Math.max(value, 0), 100);

  return (
    <div className={cn(styles.wrapper, className)}>
      <div className={styles.topRow}>
        <span className={styles.title}>{label}</span>
        <span className={styles.valText}>{displayValue || `${clamped}%`}</span>
      </div>
      <div className={styles.track}>
        <div className={styles.fill} style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}
