import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './HorizontalBarChart.module.css';

export interface HorizontalBarItem {
  label: string;
  value: number; // 0 to 100
  displayValue?: string;
  color?: string;
}

export interface HorizontalBarChartProps {
  data: HorizontalBarItem[];
  className?: string;
}

export function HorizontalBarChart({ data = [], className }: HorizontalBarChartProps) {
  const maxVal = Math.max(...data.map((d) => d.value), 100);

  return (
    <div className={cn(styles.container, className)}>
      {data.map((item, idx) => {
        const percent = Math.round((item.value / maxVal) * 100);
        return (
          <div key={idx} className={styles.item}>
            <span className={styles.label}>{item.label}</span>
            <div className={styles.barWrapper}>
              <div
                className={styles.fill}
                style={{
                  width: `${percent}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>
            <span className={styles.value}>{item.displayValue || `${item.value}%`}</span>
          </div>
        );
      })}
    </div>
  );
}

