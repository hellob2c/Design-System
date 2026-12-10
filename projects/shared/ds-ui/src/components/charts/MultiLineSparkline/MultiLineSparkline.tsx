import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './MultiLineSparkline.module.css';

export interface MultiLineSparklineProps {
  seriesA?: number[];
  seriesB?: number[];
  data?: number[][];
  className?: string;
}

export function MultiLineSparkline({
  seriesA: propA,
  seriesB: propB,
  data,
  className,
}: MultiLineSparklineProps) {
  const defaultA = [12, 18, 15, 25, 22, 35, 42];
  const defaultB = [8, 14, 12, 19, 17, 28, 33];

  const seriesA = Array.isArray(propA)
    ? propA
    : Array.isArray(data?.[0])
    ? data[0]
    : defaultA;
  const seriesB = Array.isArray(propB)
    ? propB
    : Array.isArray(data?.[1])
    ? data[1]
    : defaultB;

  const all = [...seriesA, ...seriesB];
  const min = all.length > 0 ? Math.min(...all) : 0;
  const max = all.length > 0 ? Math.max(...all) : 1;
  const range = max - min || 1;
  const width = 120;
  const height = 36;
  const toPts = (s: number[]) => {
    if (!Array.isArray(s) || s.length === 0) return '';
    return s
      .map(
        (d, i) =>
          `${(i / Math.max(s.length - 1, 1)) * width},${
            height - ((d - min) / range) * (height - 4) - 2
          }`
      )
      .join(' ');
  };

  return (
    <div className={cn(styles.wrapper, className)}>
      <svg width={width} height={height} className={styles.svg}>
        <polyline points={toPts(seriesA)} fill="none" stroke="#f47920" strokeWidth="2" strokeLinecap="round" />
        <polyline points={toPts(seriesB)} fill="none" stroke="#60a5fa" strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />
      </svg>
      <div className={styles.legend}>
        <span className={styles.legA}>● Fe550D</span>
        <span className={styles.legB}>┄ Fe500</span>
      </div>
    </div>
  );
}
