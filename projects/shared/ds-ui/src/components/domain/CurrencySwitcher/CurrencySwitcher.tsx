'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './CurrencySwitcher.module.css';

export interface CurrencySwitcherProps {
  onCurrencyChange?: (c: string) => void;
  className?: string;
}

export function CurrencySwitcher({ onCurrencyChange, className }: CurrencySwitcherProps) {
  const [curr, setCurr] = useState('INR');
  const select = (c: string) => {
    setCurr(c);
    onCurrencyChange?.(c);
  };
  return (
    <div className={cn(styles.wrapper, className)}>
      {['INR (₹)', 'USD ($)', 'EUR (€)'].map((c) => {
        const code = c.slice(0, 3);
        return (
          <button
            key={code}
            type="button"
            className={cn(styles.btn, curr === code && styles.active)}
            onClick={() => select(code)}
          >
            {c}
          </button>
        );
      })}
    </div>
  );
}
