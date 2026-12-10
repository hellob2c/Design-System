'use client';

import React, { useState } from 'react';
import styles from './GaugeNeedleSpring.module.css';

export interface GaugeNeedleSpringProps {
  className?: string;
}

export function GaugeNeedleSpring({ className = '' }: GaugeNeedleSpringProps) {
  const [val, setVal] = useState(65);

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.dial}>
        <div
          className={styles.needle}
          style={{ transform: `rotate(${(val / 100) * 180 - 90}deg)` }}
        />
        <div className={styles.pin} />
      </div>
      <div className={styles.info}>
        <span>{val} MB/s</span>
        <button type="button" className={styles.btn} onClick={() => setVal(Math.floor(Math.random() * 80) + 10)}>
          Test
        </button>
      </div>
    </div>
  );
}
