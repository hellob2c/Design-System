import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './IconBulletList.module.css';

export interface IconBulletItem {
  icon: React.ReactNode;
  title: string;
  description?: string;
}

export interface IconBulletListProps {
  items: IconBulletItem[];
  className?: string;
}

export function IconBulletList({ items = [], className }: IconBulletListProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      {items.map((it, i) => (
        <div key={i} className={styles.row}>
          <div className={styles.iconBox}>{it.icon}</div>
          <div className={styles.content}>
            <span className={styles.title}>{it.title}</span>
            {it.description && <span className={styles.desc}>{it.description}</span>}
          </div>
        </div>
      ))}
    </div>
  );
}
