'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './RangeSlider.module.css';

export interface RangeSliderProps {
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: [number, number];
  label?: string;
  onChange?: (range: [number, number]) => void;
  className?: string;
}

export function RangeSlider({
  min = 0,
  max = 100,
  step = 1,
  defaultValue = [20, 80],
  label,
  onChange,
  className,
}: RangeSliderProps) {
  const [minVal, setMinVal] = useState(defaultValue[0]);
  const [maxVal, setMaxVal] = useState(defaultValue[1]);

  return (
    <div className={cn(styles.wrapper, className)}>
      {label && (
        <div className={styles.header}>
          <span className={styles.label}>{label}</span>
          <span className={styles.values}>{minVal} - {maxVal}</span>
        </div>
      )}
      <div className={styles.sliderRow}>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={minVal}
          onChange={(e) => {
            const v = Math.min(Number(e.target.value), maxVal - step);
            setMinVal(v);
            onChange?.([v, maxVal]);
          }}
          className={styles.rangeInput}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={maxVal}
          onChange={(e) => {
            const v = Math.max(Number(e.target.value), minVal + step);
            setMaxVal(v);
            onChange?.([minVal, v]);
          }}
          className={styles.rangeInput}
        />
      </div>
    </div>
  );
}
