import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './ValidationMessage.module.css';

export interface ValidationMessageProps {
  type?: 'error' | 'success' | 'warning';
  message: string;
  className?: string;
}

export function ValidationMessage({ type = 'error', message, className }: ValidationMessageProps) {
  return (
    <div className={cn(styles.wrapper, styles[type], className)}>
      <span className={styles.icon}>{type === 'success' ? '✓' : type === 'warning' ? '⚠' : '✕'}</span>
      <span className={styles.text}>{message}</span>
    </div>
  );
}
