import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './ProfilePill.module.css';

export interface ProfilePillProps {
  initials: string;
  name: string;
  role?: string;
  className?: string;
}

export function ProfilePill({ initials, name, role = 'Quality QA', className }: ProfilePillProps) {
  return (
    <div className={cn(styles.pill, className)}>
      <span className={styles.avatar}>{initials}</span>
      <div className={styles.info}>
        <span className={styles.name}>{name}</span>
        <span className={styles.role}>{role}</span>
      </div>
    </div>
  );
}
