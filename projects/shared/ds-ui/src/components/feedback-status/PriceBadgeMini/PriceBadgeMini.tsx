import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './PriceBadgeMini.module.css';

export interface PriceBadgeMiniProps {
  price: string;
  unit?: string;
  className?: string;
}

export function PriceBadgeMini({ price, unit = '/MT', className }: PriceBadgeMiniProps) {
  return (
    <span className={cn(styles.badge, className)}>
      <strong className={styles.p}>{price}</strong>
      <span className={styles.u}>{unit}</span>
    </span>
  );
}
