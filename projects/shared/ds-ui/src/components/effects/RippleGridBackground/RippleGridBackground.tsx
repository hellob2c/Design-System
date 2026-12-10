'use client';

import React, { useState } from 'react';
import styles from './RippleGridBackground.module.css';

export interface RippleGridBackgroundProps {
  className?: string;
}

export function RippleGridBackground({ className = '' }: RippleGridBackgroundProps) {
  const [pulse, setPulse] = useState(false);

  const trigger = () => {
    setPulse(true);
    setTimeout(() => setPulse(false), 800);
  };

  return (
    <div className={`${styles.wrap} ${className}`} onClick={trigger}>
      <div className={`${styles.grid} ${pulse ? styles.gridRippling : ''}`} />
      <span className={styles.text}>Click to Ripple Grid</span>
    </div>
  );
}
