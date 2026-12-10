'use client';

import React, { useState } from 'react';
import styles from './MultiCurrencyConverter.module.css';

export interface MultiCurrencyConverterProps {
  className?: string;
}

export function MultiCurrencyConverter({ className = '' }: MultiCurrencyConverterProps) {
  const [currency, setCurrency] = useState('USD');
  const rates: Record<string, { symbol: string; rate: number }> = {
    USD: { symbol: '$', rate: 1.0 },
    EUR: { symbol: '€', rate: 0.92 },
    GBP: { symbol: '£', rate: 0.79 },
    JPY: { symbol: '¥', rate: 154.2 }
  };

  const basePrice = 49;
  const converted = Math.round(basePrice * rates[currency].rate);

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.top}>
        <span className={styles.label}>Select Billing Currency</span>
        <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={styles.select}>
          <option value="USD">USD ($)</option>
          <option value="EUR">EUR (€)</option>
          <option value="GBP">GBP (£)</option>
          <option value="JPY">JPY (¥)</option>
        </select>
      </div>
      <div className={styles.priceRow}>
        <span className={styles.amount}>{rates[currency].symbol}{converted}</span>
        <span className={styles.period}>/ seat / month</span>
      </div>
    </div>
  );
}
