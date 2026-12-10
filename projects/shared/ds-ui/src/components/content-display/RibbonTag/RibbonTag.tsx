import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './RibbonTag.module.css';

export interface RibbonTagProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'steel';
  className?: string;
}

export function RibbonTag({ label, variant = 'primary', className }: RibbonTagProps) {
  return (
    <span className={cn(styles.ribbon, styles[variant], className)}>
      {label}
    </span>
  );
}
