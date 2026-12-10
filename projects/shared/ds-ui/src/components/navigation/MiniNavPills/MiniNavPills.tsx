'use client';
import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './MiniNavPills.module.css';

export interface MiniNavPillsProps {
  items: (string | { id?: string; label: string })[];
  active?: string;
  onSelect?: (item: string) => void;
  className?: string;
}

export function MiniNavPills({ items = [], active = '', onSelect, className }: MiniNavPillsProps) {
  return (
    <div className={cn(styles.pills, className)}>
      {items.map((it, idx) => {
        const label = typeof it === 'string' ? it : (it?.label ?? String(idx));
        const key = typeof it === 'string' ? it : (it?.id ?? String(idx));
        return (
          <button
            key={`mnp-${key}-${idx}`}
            type="button"
            className={cn(styles.pill, (key === active || label === active) && styles.active)}
            onClick={() => onSelect?.(key)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
