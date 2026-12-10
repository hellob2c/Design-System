import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './KeyValueList.module.css';

export interface KeyValueItem {
  label: string;
  value: React.ReactNode;
}

export interface KeyValueListProps {
  items: KeyValueItem[];
  striped?: boolean;
  className?: string;
}

export function KeyValueList({ items = [], striped = false, className }: KeyValueListProps) {
  return (
    <dl className={cn(styles.list, striped && styles.striped, className)}>
      {items.map((it, idx) => (
        <div key={idx} className={styles.row}>
          <dt className={styles.label}>{it.label}</dt>
          <dd className={styles.value}>{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}
