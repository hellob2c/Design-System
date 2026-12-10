import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './LabeledDivider.module.css';

export interface LabeledDividerProps {
  label: string;
  className?: string;
}

export function LabeledDivider({ label, className }: LabeledDividerProps) {
  return (
    <div className={cn(styles.divider, className)}>
      <span className={styles.line} />
      <span className={styles.text}>{label}</span>
      <span className={styles.line} />
    </div>
  );
}
