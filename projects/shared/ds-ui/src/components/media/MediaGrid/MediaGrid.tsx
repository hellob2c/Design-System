import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './MediaGrid.module.css';

export interface MediaGridProps {
  children: React.ReactNode;
  columns?: number;
  className?: string;
}

export function MediaGrid({ children, columns = 3, className }: MediaGridProps) {
  return (
    <div
      className={cn(styles.grid, className)}
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
    >
      {children}
    </div>
  );
}
