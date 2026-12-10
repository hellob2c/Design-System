'use client';
import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './ColorInput.module.css';

export interface ColorInputProps {
  value: string;
  onChange: (hex: string) => void;
  label?: string;
  className?: string;
}

export function ColorInput({ value, onChange, label, className }: ColorInputProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.row}>
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={styles.colorPicker}
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={styles.hexInput}
        />
      </div>
    </div>
  );
}
