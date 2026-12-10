'use client';
import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SegmentedControl.module.css';

export interface SegmentedControlOption {
  value: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
}

export interface SegmentedControlProps {
  options: SegmentedControlOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export function SegmentedControl({
  options = [],
  value,
  onChange,
  className,
}: SegmentedControlProps) {
  return (
    <div className={cn(styles.wrapper, className)} role="radiogroup">
      {options.map((opt) => {
        const isSelected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={isSelected}
            className={cn(styles.segment, isSelected && styles.selected)}
            onClick={() => onChange(opt.value)}
          >
            {opt.icon && <span className={styles.icon}>{opt.icon}</span>}
            <span className={styles.label}>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
