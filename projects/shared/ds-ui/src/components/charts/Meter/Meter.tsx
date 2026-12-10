import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './Meter.module.css';

export interface MeterProps {
  value: number;
  min?: number;
  max?: number;
  low?: number;
  high?: number;
  optimum?: number;
  label?: string;
  className?: string;
}

export function Meter({
  value,
  min = 0,
  max = 100,
  low = 30,
  high = 80,
  label,
  className,
}: MeterProps) {
  const percentage = Math.min(Math.max(((value - min) / (max - min)) * 100, 0), 100);

  let variant = styles.normal;
  if (value < low) variant = styles.low;
  else if (value > high) variant = styles.high;

  return (
    <div className={cn(styles.container, className)}>
      {label && (
        <div className={styles.header}>
          <span className={styles.label}>{label}</span>
          <span className={styles.val}>{value} / {max}</span>
        </div>
      )}
      <div className={styles.track}>
        <div
          className={cn(styles.fill, variant)}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
