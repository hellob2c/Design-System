import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SparklineBars.module.css';

export interface SparklineBarsProps {
  data: number[];
  color?: string;
  height?: number;
  className?: string;
}

export function SparklineBars({ data = [], color = '#f47920', height = 32, className }: SparklineBarsProps) {
  const max = Math.max(...data, 1);
  return (
    <div className={cn(styles.wrapper, className)} style={{ height }}>
      {data.map((val, idx) => {
        const pct = Math.round((val / max) * 100);
        return (
          <div key={idx} className={styles.barCol}>
            <div className={styles.barFill} style={{ height: `${pct}%`, backgroundColor: color }} />
          </div>
        );
      })}
    </div>
  );
}
