import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SystemBanner.module.css';

export interface SystemBannerProps {
  message: string;
  actionText?: string;
  onAction?: () => void;
  className?: string;
}

export function SystemBanner({ message, actionText, onAction, className }: SystemBannerProps) {
  return (
    <div className={cn(styles.banner, className)}>
      <span className={styles.icon}>🔔</span>
      <span className={styles.msg}>{message}</span>
      {actionText && (
        <button type="button" className={styles.btn} onClick={onAction}>{actionText}</button>
      )}
    </div>
  );
}
