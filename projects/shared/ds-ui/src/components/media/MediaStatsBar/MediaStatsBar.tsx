import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './MediaStatsBar.module.css';

export interface MediaStatsBarProps {
  views: string | number;
  likes: string | number;
  shares: string | number;
  className?: string;
}

export function MediaStatsBar({ views, likes, shares, className }: MediaStatsBarProps) {
  return (
    <div className={cn(styles.bar, className)}>
      <span className={styles.item}>👁 {views}</span>
      <span className={styles.item}>♥ {likes}</span>
      <span className={styles.item}>↗ {shares}</span>
    </div>
  );
}
