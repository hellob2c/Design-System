import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './StatBadge.module.css';

export interface StatBadgeProps {
  label: string;
  value: string;
  className?: string;
}

export function StatBadge({ label, value, className }: StatBadgeProps) {
  return (
    <div className={cn(styles.badge, className)}>
      <span className={styles.label}>{label}</span>
      <span className={styles.val}>{value}</span>
    </div>
  );
}
