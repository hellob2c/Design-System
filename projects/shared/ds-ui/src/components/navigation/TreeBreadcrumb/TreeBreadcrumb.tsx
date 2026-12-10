import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './TreeBreadcrumb.module.css';

export interface TreeBreadcrumbProps {
  pathSegments?: (string | { label?: string; name?: string })[];
  items?: (string | { label?: string; name?: string })[];
  className?: string;
}

export function TreeBreadcrumb({ pathSegments, items, className }: TreeBreadcrumbProps) {
  const segments = pathSegments || items || [];
  return (
    <div className={cn(styles.breadcrumb, className)}>
      {segments.map((seg, i) => {
        const text = typeof seg === 'string' ? seg : (seg?.label || seg?.name || '');
        return (
          <span key={i} className={styles.item}>
            {i > 0 && <span className={styles.chevron}>›</span>}
            <span className={cn(styles.seg, i === segments.length - 1 && styles.current)}>
              {text}
            </span>
          </span>
        );
      })}
    </div>
  );
}
