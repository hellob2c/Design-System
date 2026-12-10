'use client';

import React, { useState } from 'react';
import styles from './ShakeErrorInput.module.css';

export interface ShakeErrorInputProps {
  className?: string;
}

export function ShakeErrorInput({ className = '' }: ShakeErrorInputProps) {
  const [val, setVal] = useState('');
  const [shaking, setShaking] = useState(false);

  const validate = () => {
    if (!val.includes('@')) {
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
    }
  };

  return (
    <div className={`${styles.wrap} ${className}`}>
      <input
        className={`${styles.input} ${shaking ? styles.inputShake : ''}`}
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder="Enter email (test invalid)..."
      />
      <button type="button" className={styles.btn} onClick={validate}>Submit</button>
    </div>
  );
}
