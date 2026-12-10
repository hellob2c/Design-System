import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './TwoColumnList.module.css';

export interface TwoColumnListItem {
  label: string;
  value: string;
}

export interface TwoColumnListProps {
  items: TwoColumnListItem[];
  className?: string;
}

export function TwoColumnList({ items = [], className }: TwoColumnListProps) {
  return (
    <div className={cn(styles.list, className)}>
      {items.map((it, i) => (
        <div key={i} className={styles.item}>
          <span className={styles.lbl}>{it.label}</span>
          <span className={styles.val}>{it.value}</span>
        </div>
      ))}
    </div>
  );
}
