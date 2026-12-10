'use client';
import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './ToggleButtonGroup.module.css';

export interface ToggleButtonGroupOption {
  value: string;
  label: string;
}

export interface ToggleButtonGroupProps {
  options: ToggleButtonGroupOption[];
  value: string;
  onChange: (val: string) => void;
  className?: string;
}

export function ToggleButtonGroup({ options = [], value, onChange, className }: ToggleButtonGroupProps) {
  return (
    <div className={cn(styles.group, className)}>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={cn(styles.btn, opt.value === value && styles.active)}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
