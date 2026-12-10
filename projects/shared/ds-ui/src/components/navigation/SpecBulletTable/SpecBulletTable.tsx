import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SpecBulletTable.module.css';

export interface SpecBulletItem {
  spec: string;
  value: string;
}

export interface SpecBulletTableProps {
  title?: string;
  specs: SpecBulletItem[];
  className?: string;
}

export function SpecBulletTable({ title, specs = [], className }: SpecBulletTableProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      {title && <h5 className={styles.heading}>{title}</h5>}
      <div className={styles.grid}>
        {specs.map((s, idx) => (
          <div key={idx} className={styles.item}>
            <span className={styles.bullet}>▸</span>
            <span className={styles.spec}>{s.spec}:</span>
            <strong className={styles.val}>{s.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
