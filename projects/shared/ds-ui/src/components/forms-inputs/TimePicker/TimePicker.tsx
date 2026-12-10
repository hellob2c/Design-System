import React, { type ChangeEvent } from 'react';
import { cn } from '../../../utils/cn';
import styles from './TimePicker.module.css';

export interface TimePickerProps {
  label?: string;
  value?: string; // HH:MM
  onChange?: (time: string) => void;
  className?: string;
}

export function TimePicker({
  label,
  value = '12:00',
  onChange,
  className,
}: TimePickerProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value);
  };

  return (
    <div className={cn(styles.container, className)}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.wrapper}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        <input
          type="time"
          value={value}
          onChange={handleChange}
          className={styles.input}
        />
      </div>
    </div>
  );
}
