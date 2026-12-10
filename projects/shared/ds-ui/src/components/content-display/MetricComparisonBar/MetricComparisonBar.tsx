import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './MetricComparisonBar.module.css';

export interface MetricComparisonBarProps {
  label: string;
  valA: number;
  valB: number;
  labelA?: string;
  labelB?: string;
  unit?: string;
  className?: string;
}

export function MetricComparisonBar({
  label,
  valA,
  valB,
  labelA = 'IS 1786',
  labelB = 'Jindal Fe550D',
  unit = 'MPa',
  className,
}: MetricComparisonBarProps) {
  const max = Math.max(valA, valB) * 1.2;
  return (
    <div className={cn(styles.wrapper, className)}>
      <span className={styles.title}>{label}</span>
      <div className={styles.row}>
        <span className={styles.tag}>{labelA}: {valA} {unit}</span>
        <div className={styles.track}>
          <div className={styles.fillA} style={{ width: `${(valA / max) * 100}%` }} />
        </div>
      </div>
      <div className={styles.row}>
        <span className={styles.tag}>{labelB}: {valB} {unit}</span>
        <div className={styles.track}>
          <div className={styles.fillB} style={{ width: `${(valB / max) * 100}%` }} />
        </div>
      </div>
    </div>
  );
}
