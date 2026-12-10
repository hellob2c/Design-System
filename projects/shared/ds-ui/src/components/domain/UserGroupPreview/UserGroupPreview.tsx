import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './UserGroupPreview.module.css';

export interface UserGroupPreviewProps {
  initials: string[];
  extraCount?: number;
  className?: string;
}

export function UserGroupPreview({ initials = ['JS', 'VK', 'PT'], extraCount = 4, className }: UserGroupPreviewProps) {
  return (
    <div className={cn(styles.group, className)}>
      {initials.map((init, i) => (
        <span key={i} className={styles.avatar}>{init}</span>
      ))}
      {extraCount > 0 && <span className={styles.extra}>+{extraCount}</span>}
    </div>
  );
}
