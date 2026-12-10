import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './ProcessingIndicator.module.css';

export interface ProcessingIndicatorProps {
  label?: string;
  className?: string;
}

export function ProcessingIndicator({ label = 'Hot Rolling In Progress...', className }: ProcessingIndicatorProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      <div className={styles.dots}>
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
      </div>
      <span className={styles.label}>{label}</span>
    </div>
  );
}
