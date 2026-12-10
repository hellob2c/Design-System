import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './AlertToast.module.css';

export interface AlertToastProps {
  title: string;
  message?: string;
  variant?: 'success' | 'error' | 'info';
  onClose?: () => void;
  className?: string;
}

export function AlertToast({ title, message, variant = 'success', onClose, className }: AlertToastProps) {
  return (
    <div className={cn(styles.toast, styles[variant], className)} role="alert">
      <div className={styles.body}>
        <strong className={styles.title}>{title}</strong>
        {message && <p className={styles.msg}>{message}</p>}
      </div>
      {onClose && (
        <button type="button" className={styles.closeBtn} onClick={onClose} aria-label="Dismiss">✕</button>
      )}
    </div>
  );
}
