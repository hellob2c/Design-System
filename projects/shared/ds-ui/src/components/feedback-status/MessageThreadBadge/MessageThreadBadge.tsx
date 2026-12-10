import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './MessageThreadBadge.module.css';

export interface MessageThreadBadgeProps {
  count: number;
  className?: string;
}

export function MessageThreadBadge({ count, className }: MessageThreadBadgeProps) {
  return (
    <span className={cn(styles.badge, className)}>
      💬 {count} replies
    </span>
  );
}
