import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './DotNavigation.module.css';

export interface DotNavigationProps {
  total: number;
  active: number;
  onSelect: (index: number) => void;
  className?: string;
}

export function DotNavigation({ total, active, onSelect, className }: DotNavigationProps) {
  return (
    <div className={cn(styles.dots, className)}>
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          type="button"
          className={cn(styles.dot, i === active && styles.active)}
          onClick={() => onSelect(i)}
          aria-label={`Go to slide ${i + 1}`}
        />
      ))}
    </div>
  );
}
