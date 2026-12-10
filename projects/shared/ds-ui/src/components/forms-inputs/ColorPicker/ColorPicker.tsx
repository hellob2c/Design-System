'use client';

import React, { type ChangeEvent } from 'react';
import { cn } from '../../../utils/cn';
import styles from './ColorPicker.module.css';

export interface ColorPickerProps {
  label?: string;
  value?: string;
  onChange?: (color: string) => void;
  className?: string;
}

export function ColorPicker({
  label,
  value = '#f47920',
  onChange,
  className,
}: ColorPickerProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value);
  };

  return (
    <div className={cn(styles.wrapper, className)}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.row}>
        <input
          type="color"
          value={value}
          onChange={handleChange}
          className={styles.colorPicker}
        />
        <span className={styles.hexCode}>{value.toUpperCase()}</span>
      </div>
    </div>
  );
}

