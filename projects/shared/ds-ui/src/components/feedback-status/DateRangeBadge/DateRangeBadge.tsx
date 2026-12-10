import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './DateRangeBadge.module.css';

export interface DateRangeBadgeProps {
  startDate: string;
  endDate: string;
  className?: string;
}

export function DateRangeBadge({ startDate, endDate, className }: DateRangeBadgeProps) {
  return (
    <div className={cn(styles.badge, className)}>
      <span className={styles.icon}>📅</span>
      <span>{startDate}</span>
      <span className={styles.sep}>→</span>
      <span>{endDate}</span>
    </div>
  );
}
