import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './IconNumberBadge.module.css';

export interface IconNumberBadgeProps {
  num: number;
  label: string;
  className?: string;
}

export function IconNumberBadge({ num, label, className }: IconNumberBadgeProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      <span className={styles.num}>{num}</span>
      <span className={styles.text}>{label}</span>
    </div>
  );
}
