import React, { type HTMLAttributes } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Progress.module.css';

export type ProgressSize = 'sm' | 'md' | 'lg';

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> {
  value: number; // 0 to 100
  max?: number;
  label?: string;
  showValue?: boolean;
  size?: ProgressSize;
}

const sizeClasses: Record<ProgressSize, string> = {
  sm: styles.sizeSm,
  md: styles.sizeMd,
  lg: styles.sizeLg,
};

export function Progress({
  value,
  max = 100,
  label,
  showValue = false,
  size = 'md',
  className,
  ...props
}: ProgressProps) {
  const percentage = Math.min(Math.max(Math.round((value / max) * 100), 0), 100);

  return (
    <div className={cn(styles.wrapper, className)} {...props}>
      {(label || showValue) && (
        <div className={styles.labelRow}>
          {label && <span className={styles.label}>{label}</span>}
          {showValue && <span className={styles.value}>{percentage}%</span>}
        </div>
      )}
      <div className={cn(styles.track, sizeClasses[size])}>
        <div className={styles.bar} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}

