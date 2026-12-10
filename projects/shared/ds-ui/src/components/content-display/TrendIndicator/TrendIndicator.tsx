import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './TrendIndicator.module.css';

export interface TrendIndicatorProps {
  value: string;
  isPositive?: boolean;
  label?: string;
  className?: string;
}

export function TrendIndicator({ value, isPositive = true, label, className }: TrendIndicatorProps) {
  return (
    <div className={cn(styles.wrapper, isPositive ? styles.positive : styles.negative, className)}>
      <span className={styles.arrow}>{isPositive ? '↗' : '↘'}</span>
      <span className={styles.val}>{value}</span>
      {label && <span className={styles.label}>{label}</span>}
    </div>
  );
}
