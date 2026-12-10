'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './QuantityCounter.module.css';

export interface QuantityCounterProps {
  value?: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  onChange?: (val: number) => void;
  className?: string;
}

export function QuantityCounter({
  value = 1,
  min = 1,
  max = 999,
  step = 1,
  unit = 'MT',
  onChange,
  className,
}: QuantityCounterProps) {
  const [count, setCount] = useState(value);
  const update = (v: number) => {
    const next = Math.max(min, Math.min(max, v));
    setCount(next);
    onChange?.(next);
  };
  return (
    <div className={cn(styles.wrapper, className)}>
      <button type="button" className={styles.btn} onClick={() => update(count - step)}>−</button>
      <span className={styles.val}>{count} {unit}</span>
      <button type="button" className={styles.btn} onClick={() => update(count + step)}>+</button>
    </div>
  );
}
