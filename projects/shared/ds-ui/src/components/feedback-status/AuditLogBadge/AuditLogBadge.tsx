import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './AuditLogBadge.module.css';

export interface AuditLogBadgeProps {
  action: string;
  user: string;
  time: string;
  className?: string;
}

export function AuditLogBadge({ action, user, time, className }: AuditLogBadgeProps) {
  return (
    <div className={cn(styles.badge, className)}>
      <span className={styles.action}>{action}</span>
      <span className={styles.user}>by {user}</span>
      <span className={styles.time}>{time}</span>
    </div>
  );
}
