'use client';

import React from 'react';
import styles from './LiquidFillButton.module.css';

export interface LiquidFillButtonProps {
  label?: string;
  className?: string;
}

export function LiquidFillButton({ label = 'Liquid Fuel', className = '' }: LiquidFillButtonProps) {
  return (
    <button type="button" className={`${styles.btn} ${className}`}>
      <span className={styles.liquid} />
      <span className={styles.text}>{label}</span>
    </button>
  );
}
