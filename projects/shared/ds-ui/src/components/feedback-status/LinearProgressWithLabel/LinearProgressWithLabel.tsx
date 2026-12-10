import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './LinearProgressWithLabel.module.css';

export interface LinearProgressWithLabelProps {
  value: number;
  label?: string;
  className?: string;
}

export function LinearProgressWithLabel({ value, label, className }: LinearProgressWithLabelProps) {
  const clamped = Math.min(Math.max(value, 0), 100);
  return (
    <div className={cn(styles.wrapper, className)}>
      <div className={styles.row}>
        {label && <span className={styles.label}>{label}</span>}
        <span className={styles.pct}>{clamped}%</span>
      </div>
      <div className={styles.track}>
        <div className={styles.fill} style={{ width: `${clamped}%` }} />
      </div>
    </div>
  );
}
