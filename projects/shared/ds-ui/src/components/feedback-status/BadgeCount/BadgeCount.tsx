import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './BadgeCount.module.css';

export interface BadgeCountProps {
  count: number;
  max?: number;
  children: React.ReactNode;
  className?: string;
}

export function BadgeCount({ count, max = 99, children, className }: BadgeCountProps) {
  const display = count > max ? `${max}+` : count;
  return (
    <div className={cn(styles.wrapper, className)}>
      {children}
      {count > 0 && <span className={styles.badge}>{display}</span>}
    </div>
  );
}
