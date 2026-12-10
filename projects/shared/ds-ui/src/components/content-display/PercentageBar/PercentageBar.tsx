import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './PercentageBar.module.css';

export interface PercentageBarProps {
  value: number;
  label?: string;
  className?: string;
}

export function PercentageBar({ value, label, className }: PercentageBarProps) {
  const clamped = Math.min(Math.max(value, 0), 100);
  return (
    <div className={cn(styles.wrapper, className)}>
      {label && (
        <div className={styles.header}>
          <span className={styles.label}>{label}</span>
          <span className={styles.pct}>{clamped}%</span>
        </div>
      )}
      <div className={styles.track}>
        <div className={styles.fill} style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}
