import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './BulletList.module.css';

export interface BulletListProps {
  items: (string | { label?: string; text?: string; title?: string } | React.ReactNode)[];
  variant?: 'disc' | 'check' | 'dash' | 'brand';
  className?: string;
}

export function BulletList({ items = [], variant = 'brand', className }: BulletListProps) {
  return (
    <ul className={cn(styles.list, styles[variant], className)}>
      {items.map((it, i) => {
        const content = (typeof it === 'object' && it !== null && !React.isValidElement(it))
          ? ((it as any).label || (it as any).text || (it as any).title || JSON.stringify(it))
          : it;
        return (
          <li key={i} className={styles.item}>
            {variant === 'brand' && <span className={styles.brandDot} />}
            {variant === 'check' && <span className={styles.checkIcon}>✓</span>}
            {variant === 'dash' && <span className={styles.dashIcon}>—</span>}
            <span className={styles.text}>{content}</span>
          </li>
        );
      })}
    </ul>
  );
}
