'use client';

import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './SteelCalculator.module.css';

export interface SteelCalculatorProps {
  className?: string;
}

export function SteelCalculator({ className }: SteelCalculatorProps) {
  const [builtUpArea, setBuiltUpArea] = useState<number>(1200); // sq ft
  const [floors, setFloors] = useState<number>(2);

  // Industry estimation formula for residential RCC construction: ~3.5 to 4 kg per sq ft of built-up area
  const estimatedKg = Math.round(builtUpArea * floors * 3.8);
  const estimatedMt = (estimatedKg / 1000).toFixed(2);

  return (
    <div className={cn(styles.card, className)}>
      <h3 className={styles.title}>TMT Steel Estimator</h3>
      <div className={styles.inputs}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <label style={{ fontSize: '0.8rem', fontWeight: 500, color: '#4b5563' }}>Built-up Area (Sq Ft)</label>
          <input
            type="number"
            value={builtUpArea}
            onChange={(e) => setBuiltUpArea(Number(e.target.value))}
            style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '0.875rem' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <label style={{ fontSize: '0.8rem', fontWeight: 500, color: '#4b5563' }}>Total Floors</label>
          <input
            type="number"
            value={floors}
            min={1}
            max={10}
            onChange={(e) => setFloors(Number(e.target.value))}
            style={{ padding: '0.5rem', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '0.875rem' }}
          />
        </div>
      </div>

      <div className={styles.resultBox}>
        <span className={styles.resultLabel}>Estimated Fe550D TMT:</span>
        <span className={styles.resultVal}>{estimatedMt} MT <span style={{ fontSize: '0.9rem', color: '#6b7280' }}>({estimatedKg.toLocaleString()} kg)</span></span>
      </div>
    </div>
  );
}
