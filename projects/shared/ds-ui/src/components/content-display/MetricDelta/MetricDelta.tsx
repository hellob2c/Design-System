import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './MetricDelta.module.css';

export interface MetricDeltaProps {
  current: number;
  previous: number;
  unit?: string;
  className?: string;
}

export function MetricDelta({ current, previous, unit = '', className }: MetricDeltaProps) {
  const diff = current - previous;
  const pct = previous ? ((diff / previous) * 100).toFixed(1) : '0';
  const isUp = diff >= 0;

  return (
    <div className={cn(styles.wrapper, className)}>
      <span className={styles.curr}>{current}{unit}</span>
      <span className={cn(styles.badge, isUp ? styles.up : styles.down)}>
        {isUp ? '+' : ''}{pct}%
      </span>
    </div>
  );
}
