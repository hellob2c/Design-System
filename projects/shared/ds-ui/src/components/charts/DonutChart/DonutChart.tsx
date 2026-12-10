import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './DonutChart.module.css';

export interface DonutSegment {
  label: string;
  value: number;
  color: string;
}

export interface DonutChartProps {
  segments: DonutSegment[];
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export function DonutChart({
  segments = [],
  size = 90,
  strokeWidth = 14,
  className,
}: DonutChartProps) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let currentOffset = 0;

  return (
    <div className={cn(styles.container, className)}>
      <div className={styles.donut} style={{ width: size, height: size }}>
        <svg className={styles.svg} width={size} height={size}>
          {segments.map((seg, idx) => {
            const segmentLength = (seg.value / total) * circumference;
            const strokeDasharray = `${segmentLength} ${circumference - segmentLength}`;
            const strokeDashoffset = -currentOffset;
            currentOffset += segmentLength;

            return (
              <circle
                key={idx}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke={seg.color}
                strokeWidth={strokeWidth}
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                fill="none"
              />
            );
          })}
        </svg>
      </div>

      <div className={styles.legend}>
        {segments.map((seg, idx) => (
          <div key={idx} className={styles.legendItem}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span className={styles.dot} style={{ backgroundColor: seg.color }} />
              <span style={{ color: '#4b5563' }}>{seg.label}</span>
            </div>
            <span style={{ fontWeight: 600, color: '#111827' }}>
              {Math.round((seg.value / total) * 100)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
