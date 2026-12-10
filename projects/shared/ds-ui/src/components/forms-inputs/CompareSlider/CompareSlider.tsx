'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './CompareSlider.module.css';

export interface CompareSliderProps {
  leftValue: string | number;
  rightValue: string | number;
  leftLabel: string;
  rightLabel: string;
  className?: string;
}

export function CompareSlider({
  leftValue,
  rightValue,
  leftLabel,
  rightLabel,
  className,
}: CompareSliderProps) {
  const [split, setSplit] = useState(50);

  return (
    <div className={cn(styles.container, className)}>
      <div className={styles.bar}>
        <div className={styles.leftSide} style={{ width: `${split}%` }}>
          <span className={styles.label}>{leftLabel}</span>
          <span className={styles.value}>{leftValue}</span>
        </div>
        <div className={styles.rightSide} style={{ width: `${100 - split}%` }}>
          <span className={styles.label}>{rightLabel}</span>
          <span className={styles.value}>{rightValue}</span>
        </div>
      </div>
      <input
        type="range"
        min="10"
        max="90"
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        className={styles.rangeInput}
        aria-label="Adjust comparison split"
      />
    </div>
  );
}
