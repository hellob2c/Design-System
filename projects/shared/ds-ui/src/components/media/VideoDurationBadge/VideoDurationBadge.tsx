import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './VideoDurationBadge.module.css';

export interface VideoDurationBadgeProps {
  duration: string;
  className?: string;
}

export function VideoDurationBadge({ duration, className }: VideoDurationBadgeProps) {
  return (
    <span className={cn(styles.badge, className)}>
      ▶ {duration}
    </span>
  );
}
