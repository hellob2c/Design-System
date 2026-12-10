'use client';

import React, { useState } from 'react';
import styles from './PhoneNumberPrefixInput.module.css';

export interface PhoneNumberPrefixInputProps {
  className?: string;
}

export function PhoneNumberPrefixInput({ className = '' }: PhoneNumberPrefixInputProps) {
  const [val, setVal] = useState('555-0192');

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.prefixGroup}>
        <span className={styles.flag}>🇺🇸</span>
        <span className={styles.code}>+1</span>
      </div>
      <input
        type="tel"
        className={styles.input}
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder="Enter phone..."
      />
    </div>
  );
}
