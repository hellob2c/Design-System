'use client';

import React, { useState } from 'react';
import styles from './SuccessCheckmarkDraw.module.css';

export interface SuccessCheckmarkDrawProps {
  className?: string;
}

export function SuccessCheckmarkDraw({ className = '' }: SuccessCheckmarkDrawProps) {
  const [key, setKey] = useState(0);

  return (
    <div className={`${styles.wrap} ${className}`} onClick={() => setKey(k => k + 1)}>
      <svg key={key} className={styles.svg} viewBox="0 0 52 52">
        <circle className={styles.circle} cx="26" cy="26" r="24" />
        <path className={styles.check} d="M14 27 l8 8 l16 -16" />
      </svg>
      <span className={styles.text}>Click to replay check</span>
    </div>
  );
}
