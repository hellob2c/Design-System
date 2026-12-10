import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './CompactBreadcrumb.module.css';

export interface CompactBreadcrumbProps {
  items: (string | { label?: string; name?: string; text?: string })[];
  className?: string;
}

export function CompactBreadcrumb({ items = [], className }: CompactBreadcrumbProps) {
  return (
    <nav className={cn(styles.nav, className)} aria-label="Breadcrumb">
      {items.map((it, i) => {
        const text = typeof it === 'string' ? it : (it?.label || it?.name || it?.text || '');
        return (
          <span key={i} className={styles.item}>
            {i > 0 && <span className={styles.sep}>/</span>}
            <span className={cn(styles.text, i === items.length - 1 && styles.current)}>{text}</span>
          </span>
        );
      })}
    </nav>
  );
}
