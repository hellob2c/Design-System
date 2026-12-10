import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './PulseDot.module.css';

export interface PulseDotProps {
  color?: 'green' | 'orange' | 'red' | 'blue';
  label?: string;
  className?: string;
}

export function PulseDot({ color = 'green', label, className }: PulseDotProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      <span className={cn(styles.dotWrap, styles[color])}>
        <span className={styles.ping} />
        <span className={styles.dot} />
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </div>
  );
}
