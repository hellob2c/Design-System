'use client';

import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './NumberStepper.module.css';

export interface NumberStepperProps {
  value: number;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  onChange: (val: number) => void;
  className?: string;
}

export function NumberStepper({
  value,
  min = 1,
  max = 999,
  step = 1,
  label,
  onChange,
  className,
}: NumberStepperProps) {
  const decrement = () => {
    if (value - step >= min) onChange(value - step);
  };

  const increment = () => {
    if (value + step <= max) onChange(value + step);
  };

  return (
    <div className={cn(styles.wrapper, className)}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.container}>
        <button
          type="button"
          disabled={value <= min}
          onClick={decrement}
          className={styles.button}
          aria-label="Decrease quantity"
        >
          −
        </button>
        <input
          type="number"
          value={value}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (!isNaN(v) && v >= min && v <= max) onChange(v);
          }}
          className={styles.input}
        />
        <button
          type="button"
          disabled={value >= max}
          onClick={increment}
          className={styles.button}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
    </div>
  );
}

