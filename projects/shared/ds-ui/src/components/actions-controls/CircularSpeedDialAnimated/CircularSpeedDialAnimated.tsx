'use client';

import React, { useState } from 'react';
import styles from './CircularSpeedDialAnimated.module.css';

export interface CircularSpeedDialAnimatedProps {
  className?: string;
}

export function CircularSpeedDialAnimated({ className = '' }: CircularSpeedDialAnimatedProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`${styles.box} ${className}`}>
      {open && (
        <div className={styles.actions}>
          <button type="button" className={styles.btn}>⚡</button>
          <button type="button" className={styles.btn}>💾</button>
        </div>
      )}
      <button
        type="button"
        className={`${styles.trigger} ${open ? styles.triggerRot : ''}`}
        onClick={() => setOpen(!open)}
      >
        +
      </button>
    </div>
  );
}
