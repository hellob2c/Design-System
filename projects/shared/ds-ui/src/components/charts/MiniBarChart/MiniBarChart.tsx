import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './MiniBarChart.module.css';

export interface BarDataPoint {
  label: string;
  value: number; // 0 to 100
}

export interface MiniBarChartProps {
  data: BarDataPoint[];
  className?: string;
}

export function MiniBarChart({ data = [], className }: MiniBarChartProps) {
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className={cn(styles.container, className)}>
      <div className={styles.bars}>
        {data.map((item, idx) => {
          const heightPercent = Math.round((item.value / maxVal) * 100);
          return (
            <div key={idx} className={styles.barCol}>
              <div
                className={styles.bar}
                style={{ height: `${heightPercent}%` }}
                title={`${item.label}: ${item.value}`}
              />
              <span className={styles.barLabel}>{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
