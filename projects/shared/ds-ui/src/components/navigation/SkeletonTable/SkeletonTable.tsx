import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SkeletonTable.module.css';

export interface SkeletonTableProps {
  rows?: number;
  cols?: number;
  className?: string;
}

export function SkeletonTable({ rows = 4, cols = 4, className }: SkeletonTableProps) {
  return (
    <div className={cn(styles.tableWrap, className)}>
      <div className={styles.headerRow}>
        {Array.from({ length: cols }).map((_, c) => (
          <div key={c} className={cn(styles.pulse, styles.headCell)} />
        ))}
      </div>
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className={styles.row}>
          {Array.from({ length: cols }).map((_, c) => (
            <div
              key={c}
              className={cn(styles.pulse, styles.cell)}
              style={{ width: c === 0 ? '70%' : '50%' }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
