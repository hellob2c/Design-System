import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './PresenceDotAvatar.module.css';

export interface PresenceDotAvatarProps {
  initials: string;
  isOnline?: boolean;
  className?: string;
}

export function PresenceDotAvatar({ initials, isOnline = true, className }: PresenceDotAvatarProps) {
  return (
    <div className={cn(styles.wrap, className)}>
      <span className={styles.avatar}>{initials}</span>
      <span className={cn(styles.dot, isOnline ? styles.on : styles.off)} />
    </div>
  );
}
