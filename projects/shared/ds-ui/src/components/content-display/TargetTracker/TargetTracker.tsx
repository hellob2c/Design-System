import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './TargetTracker.module.css';

export interface TargetTrackerProps {
  target: number;
  current: number;
  unit?: string;
  className?: string;
}

export function TargetTracker({ target, current, unit = 'MT', className }: TargetTrackerProps) {
  const pct = Math.min(Math.round((current / target) * 100), 100);
  return (
    <div className={cn(styles.wrapper, className)}>
      <div className={styles.row}>
        <span className={styles.label}>Monthly Quota</span>
        <span className={styles.val}>{current} / {target} {unit}</span>
      </div>
      <div className={styles.track}>
        <div className={styles.fill} style={{ width: `${pct}%` }} />
      </div>
      <span className={styles.sub}>{pct}% of Target Reached</span>
    </div>
  );
}
