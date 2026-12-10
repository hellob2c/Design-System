'use client';
import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './ColorSwatchPicker.module.css';

export interface ColorSwatchPickerProps {
  colors: string[];
  selectedColor: string;
  onChange: (color: string) => void;
  className?: string;
}

export function ColorSwatchPicker({
  colors = ['#f47920', '#2563eb', '#10b981', '#ef4444', '#8b5cf6'],
  selectedColor = '#f47920',
  onChange,
  className,
}: ColorSwatchPickerProps) {
  return (
    <div className={cn(styles.grid, className)}>
      {colors.map((c) => {
        const isSelected = Boolean(selectedColor && selectedColor.toLowerCase() === c.toLowerCase());
        return (
          <button
            key={c}
            type="button"
            className={cn(styles.swatch, isSelected && styles.selected)}
            style={{ backgroundColor: c }}
            onClick={() => onChange(c)}
            title={c}
            aria-label={`Select color ${c}`}
          >
            {isSelected && (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </button>
        );
      })}
    </div>
  );
}
