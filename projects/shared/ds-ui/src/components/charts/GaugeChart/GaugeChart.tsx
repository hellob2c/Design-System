import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './GaugeChart.module.css';

export interface GaugeChartProps {
  value: number; // 0 to 100
  label?: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export function GaugeChart({
  value,
  label = 'Load Factor',
  size = 140,
  strokeWidth = 12,
  className,
}: GaugeChartProps) {
  const radius = (size - strokeWidth) / 2;
  const arcLength = Math.PI * radius;
  const clamped = Math.min(Math.max(value, 0), 100);
  const strokeDashoffset = arcLength - (clamped / 100) * arcLength;

  return (
    <div className={cn(styles.wrapper, className)} style={{ width: size, height: size / 2 + 20 }}>
      <svg className={styles.svg} width={size} height={size / 2 + strokeWidth / 2}>
        <path
          d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
          className={styles.track}
          strokeWidth={strokeWidth}
        />
        <path
          d={`M ${strokeWidth / 2} ${size / 2} A ${radius} ${radius} 0 0 1 ${size - strokeWidth / 2} ${size / 2}`}
          className={styles.fill}
          strokeWidth={strokeWidth}
          strokeDasharray={arcLength}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <div className={styles.centerInfo}>
        <span className={styles.value}>{clamped}%</span>
        {label && <span className={styles.label}>{label}</span>}
      </div>
    </div>
  );
}

