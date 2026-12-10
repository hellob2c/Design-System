import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SparklineMetric.module.css';

export interface SparklineMetricProps {
  label: string;
  value: string;
  data: number[];
  className?: string;
}

export function SparklineMetric({ label, value, data = [], className }: SparklineMetricProps) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((d, i) => `${(i / (data.length - 1)) * 60},${24 - ((d - min) / range) * 20}`).join(' ');
  return (
    <div className={cn(styles.box, className)}>
      <div className={styles.info}>
        <span className={styles.label}>{label}</span>
        <span className={styles.val}>{value}</span>
      </div>
      <svg width="60" height="24" className={styles.svg}>
        <polyline points={pts} fill="none" stroke="#f47920" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
