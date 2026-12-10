import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './DeltaStat.module.css';

export interface DeltaStatProps {
  label: string;
  value: string;
  delta: string;
  isIncrease?: boolean;
  className?: string;
}

export function DeltaStat({ label, value, delta, isIncrease = true, className }: DeltaStatProps) {
  return (
    <div className={cn(styles.card, className)}>
      <span className={styles.label}>{label}</span>
      <div className={styles.row}>
        <span className={styles.val}>{value}</span>
        <span className={cn(styles.delta, isIncrease ? styles.up : styles.down)}>
          {isIncrease ? '▲ +' : '▼ -'}{delta}
        </span>
      </div>
    </div>
  );
}
