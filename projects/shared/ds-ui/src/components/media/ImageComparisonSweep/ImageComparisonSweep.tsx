'use client';

import React, { useState } from 'react';
import styles from './ImageComparisonSweep.module.css';

export interface ImageComparisonSweepProps {
  className?: string;
}

export function ImageComparisonSweep({ className = '' }: ImageComparisonSweepProps) {
  const [val, setVal] = useState(50);

  return (
    <div className={`${styles.container} ${className}`}>
      <div className={styles.frame}>
        <div className={styles.beforeHalf} style={{ width: `${val}%` }}>
          <span>RAW 1080p</span>
        </div>
        <div className={styles.afterHalf}>
          <span>4K HDR AI</span>
        </div>
        <div className={styles.line} style={{ left: `${val}%` }} />
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={val}
        onChange={(e) => setVal(Number(e.target.value))}
        className={styles.range}
      />
    </div>
  );
}
