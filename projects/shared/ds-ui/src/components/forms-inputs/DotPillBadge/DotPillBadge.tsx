import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './DotPillBadge.module.css';

export interface DotPillBadgeProps {
  label: string;
  color?: 'green' | 'orange' | 'blue' | 'purple';
  className?: string;
}

export function DotPillBadge({ label, color = 'orange', className }: DotPillBadgeProps) {
  return (
    <span className={cn(styles.badge, styles[color], className)}>
      <span className={styles.dot} />
      <span>{label}</span>
    </span>
  );
}
