import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SemiCircleGauge.module.css';

export interface SemiCircleGaugeProps {
  value: number; // 0 to 100
  label?: string;
  className?: string;
}

export function SemiCircleGauge({ value, label = 'Tonnage', className }: SemiCircleGaugeProps) {
  const rot = (value / 100) * 180 - 90;
  return (
    <div className={cn(styles.wrapper, className)}>
      <div className={styles.dial}>
        <div className={styles.needle} style={{ transform: `rotate(${rot}deg)` }} />
      </div>
      <span className={styles.val}>{value}%</span>
      <span className={styles.label}>{label}</span>
    </div>
  );
}
