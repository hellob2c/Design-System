import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SkeletonCard.module.css';

export interface SkeletonCardProps {
  hasImage?: boolean;
  lines?: number;
  className?: string;
}

export function SkeletonCard({ hasImage = true, lines = 3, className }: SkeletonCardProps) {
  return (
    <div className={cn(styles.card, className)}>
      {hasImage && <div className={cn(styles.pulse, styles.image)} />}
      <div className={styles.body}>
        <div className={cn(styles.pulse, styles.title)} />
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn(styles.pulse, styles.line)}
            style={{ width: i === lines - 1 ? '60%' : '100%' }}
          />
        ))}
      </div>
    </div>
  );
}
