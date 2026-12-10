import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './StatusBanner.module.css';

export interface StatusBannerProps {
  statusText: string;
  variant?: 'operational' | 'degraded' | 'maintenance';
  className?: string;
}

export function StatusBanner({ statusText, variant = 'operational', className }: StatusBannerProps) {
  return (
    <div className={cn(styles.banner, styles[variant], className)}>
      <span className={styles.dot} />
      <span>{statusText}</span>
    </div>
  );
}
