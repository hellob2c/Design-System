import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SparklineArea.module.css';

export interface SparklineAreaProps {
  data: number[];
  color?: string;
  height?: number;
  width?: number;
  className?: string;
}

export function SparklineArea({
  data = [],
  color = '#f47920',
  height = 48,
  width = 160,
  className,
}: SparklineAreaProps) {
  if (!data || data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const padding = 4;

  const points = data.map((val, idx) => {
    const x = padding + (idx / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - ((val - min) / range) * (height - padding * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const lineD = `M ${points.join(' L ')}`;
  const areaD = `${lineD} L ${width - padding},${height} L ${padding},${height} Z`;

  return (
    <div className={cn(styles.container, className)}>
      <svg width={width} height={height} className={styles.svg}>
        <defs>
          <linearGradient id={`grad_${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.35" />
            <stop offset="100%" stopColor={color} stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <path d={areaD} fill={`url(#grad_${color.replace('#','')})`} />
        <path d={lineD} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
