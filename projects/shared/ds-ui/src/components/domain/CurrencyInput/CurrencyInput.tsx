import React, { type ChangeEvent } from 'react';
import { cn } from '../../../utils/cn';
import styles from './CurrencyInput.module.css';

export interface CurrencyInputProps {
  label?: string;
  value: number;
  symbol?: string;
  onChange: (val: number) => void;
  className?: string;
}

export function CurrencyInput({
  label,
  value,
  symbol = '₹',
  onChange,
  className,
}: CurrencyInputProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value.replace(/[^0-9.]/g, ''));
    if (!isNaN(val)) onChange(val);
  };

  return (
    <div className={cn(styles.container, className)}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.box}>
        <span className={styles.symbol}>{symbol}</span>
        <input
          type="text"
          value={value}
          onChange={handleChange}
          className={styles.input}
        />
      </div>
    </div>
  );
}
