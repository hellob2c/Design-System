import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './RelativeTime.module.css';

export interface RelativeTimeProps {
  timestamp: string;
  live?: boolean;
  className?: string;
}

export function RelativeTime({ timestamp, live = false, className }: RelativeTimeProps) {
  return (
    <span className={cn(styles.time, className)}>
      {live && <span className={styles.liveDot} />}
      {timestamp}
    </span>
  );
}
