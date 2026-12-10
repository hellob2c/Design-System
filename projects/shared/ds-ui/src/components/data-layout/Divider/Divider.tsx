import React, { type ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Divider.module.css';

export interface DividerProps {
  label?: ReactNode;
  className?: string;
}

export function Divider({ label, className }: DividerProps) {
  if (label) {
    return (
      <div className={cn(styles.withLabel, className)} role="separator">
        <span className={styles.label}>{label}</span>
      </div>
    );
  }

  return <hr className={cn(styles.divider, className)} />;
}

