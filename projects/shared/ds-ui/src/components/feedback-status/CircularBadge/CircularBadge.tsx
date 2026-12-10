import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './CircularBadge.module.css';

export interface CircularBadgeProps {
  label: string | number;
  variant?: 'primary' | 'success' | 'warning' | 'error';
  className?: string;
}

export function CircularBadge({ label, variant = 'primary', className }: CircularBadgeProps) {
  return <span className={cn(styles.badge, styles[variant], className)}>{label}</span>;
}
