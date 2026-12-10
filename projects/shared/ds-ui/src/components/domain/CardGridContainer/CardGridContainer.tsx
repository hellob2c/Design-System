import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './CardGridContainer.module.css';

export interface CardGridContainerProps {
  children: React.ReactNode;
  columns?: number;
  className?: string;
}

export function CardGridContainer({ children, columns = 3, className }: CardGridContainerProps) {
  return (
    <div
      className={cn(styles.grid, className)}
      style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}
    >
      {children}
    </div>
  );
}
