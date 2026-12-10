import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './VerificationBadge.module.css';

export interface VerificationBadgeProps {
  label?: string;
  className?: string;
}

export function VerificationBadge({ label = 'BIS Certified', className }: VerificationBadgeProps) {
  return (
    <span className={cn(styles.badge, className)}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
        <polyline points="20 6 9 17 4 12" />
      </svg>
      <span>{label}</span>
    </span>
  );
}
