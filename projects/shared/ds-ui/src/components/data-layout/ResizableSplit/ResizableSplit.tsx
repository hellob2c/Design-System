import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './ResizableSplit.module.css';

export interface ResizableSplitProps {
  left: React.ReactNode;
  right: React.ReactNode;
  className?: string;
}

export function ResizableSplit({ left, right, className }: ResizableSplitProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      <div className={styles.leftPane}>{left}</div>
      <div className={styles.divider} />
      <div className={styles.rightPane}>{right}</div>
    </div>
  );
}
