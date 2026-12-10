'use client';

import React, { useState } from 'react';
import styles from './BiometricAuthKeypad.module.css';

export interface BiometricAuthKeypadProps {
  className?: string;
}

export function BiometricAuthKeypad({ className = '' }: BiometricAuthKeypadProps) {
  const [pin, setPin] = useState<string[]>([]);

  const press = (n: number) => {
    if (pin.length < 4) setPin([...pin, String(n)]);
  };

  const clear = () => setPin([]);

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.dotsRow}>
        {[0, 1, 2, 3].map((idx) => (
          <span
            key={idx}
            className={`${styles.dot} ${idx < pin.length ? styles.dotFilled : ''}`}
          />
        ))}
      </div>
      <div className={styles.keypad}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
          <button key={num} type="button" className={styles.keyBtn} onClick={() => press(num)}>
            {num}
          </button>
        ))}
        <button type="button" className={styles.auxBtn} onClick={clear}>C</button>
        <button type="button" className={styles.keyBtn} onClick={() => press(0)}>0</button>
        <button type="button" className={styles.auxBtn}>⌫</button>
      </div>
    </div>
  );
}
