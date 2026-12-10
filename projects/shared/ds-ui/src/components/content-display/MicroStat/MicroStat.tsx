import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './MicroStat.module.css';

export interface MicroStatProps {
  label: string;
  value: string | number;
  trend?: string;
  isUp?: boolean;
  className?: string;
}

export function MicroStat({ label, value, trend, isUp, className }: MicroStatProps) {
  return (
    <div className={cn(styles.box, className)}>
      <span className={styles.label}>{label}</span>
      <div className={styles.row}>
        <span className={styles.value}>{value}</span>
        {trend && (
          <span className={cn(styles.trend, isUp ? styles.up : styles.down)}>
            {isUp ? '↑' : '↓'} {trend}
          </span>
        )}
      </div>
    </div>
  );
}
