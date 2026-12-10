import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './CapacityMeter.module.css';

export interface CapacityMeterProps {
  used: number;
  total: number;
  unit?: string;
  label?: string;
  className?: string;
}

export function CapacityMeter({ used, total, unit = 'MT', label, className }: CapacityMeterProps) {
  const pct = Math.min(Math.round((used / total) * 100), 100);
  return (
    <div className={cn(styles.wrapper, className)}>
      <div className={styles.row}>
        {label && <span className={styles.label}>{label}</span>}
        <span className={styles.stat}>{used} / {total} {unit} ({pct}%)</span>
      </div>
      <div className={styles.bar}>
        <div className={styles.fill} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
