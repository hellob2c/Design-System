import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './Sparkline.module.css';

export interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  className?: string;
}

export function Sparkline({
  data = [],
  width = 240,
  height = 50,
  className,
}: SparklineProps) {
  if (data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((val, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((val - min) / range) * (height - 8) - 4;
    return `${x},${y}`;
  });

  const pathD = `M ${points.join(' L ')}`;
  const areaD = `${pathD} L ${width},${height} L 0,${height} Z`;

  return (
    <div className={cn(styles.container, className)}>
      <svg className={styles.svg} viewBox={`0 0 ${width} ${height}`}>
        <path d={areaD} className={styles.area} />
        <path d={pathD} className={styles.line} />
      </svg>
    </div>
  );
}
