import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './StatusIndicatorBar.module.css';

export interface StatusIndicatorBarProps {
  label: string;
  status: 'Ready' | 'In Testing' | 'Dispatched' | 'Hold';
  className?: string;
}

export function StatusIndicatorBar({ label, status, className }: StatusIndicatorBarProps) {
  let badgeClass = styles.ready;
  if (status === 'In Testing') badgeClass = styles.testing;
  if (status === 'Dispatched') badgeClass = styles.dispatched;
  if (status === 'Hold') badgeClass = styles.hold;

  return (
    <div className={cn(styles.bar, className)}>
      <span className={styles.label}>{label}</span>
      <span className={cn(styles.badge, badgeClass)}>{status}</span>
    </div>
  );
}
