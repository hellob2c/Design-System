'use client';

import React from 'react';
import styles from './LiquidFillLoader.module.css';

export interface LiquidFillLoaderProps {
  className?: string;
}

export function LiquidFillLoader({ className = '' }: LiquidFillLoaderProps) {
  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.beaker}>
        <div className={styles.liquidWave} />
      </div>
      <span className={styles.pct}>Filling Buffer...</span>
    </div>
  );
}
