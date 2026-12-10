import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './ShiftScheduleBadge.module.css';

export interface ShiftScheduleBadgeProps {
  shiftName: string;
  timing: string;
  className?: string;
}

export function ShiftScheduleBadge({ shiftName = 'Morning Shift (A)', timing = '06:00 - 14:00', className }: ShiftScheduleBadgeProps) {
  return (
    <div className={cn(styles.badge, className)}>
      <span className={styles.name}>{shiftName}</span>
      <span className={styles.timing}>{timing}</span>
    </div>
  );
}
