import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './UserPresence.module.css';

export interface UserPresenceProps {
  status?: 'online' | 'busy' | 'away' | 'offline';
  label?: string;
  className?: string;
}

export function UserPresence({ status = 'online', label, className }: UserPresenceProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      <span className={cn(styles.dot, styles[status])} />
      {label && <span className={styles.label}>{label}</span>}
    </div>
  );
}
