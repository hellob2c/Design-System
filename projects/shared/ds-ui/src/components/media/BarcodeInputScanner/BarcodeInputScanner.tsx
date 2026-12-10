'use client';
import React, { useState } from 'react';
import styles from './BarcodeInputScanner.module.css';

export interface BarcodeInputScannerProps {
  onScan?: (code: string) => void;
}

export const BarcodeInputScanner: React.FC<BarcodeInputScannerProps> = ({ onScan }) => {
  const [val, setVal] = useState('890104829104');

  return (
    <div className={styles.wrapper}>
      <div className={styles.barcodeLines}>
        ||| | |||| | ||| || |||| | |||
      </div>
      <div className={styles.inputRow}>
        <input
          type="text"
          className={styles.input}
          value={val}
          onChange={(e) => setVal(e.target.value)}
        />
        <button type="button" className={styles.btn} onClick={() => onScan?.(val)}>Scan</button>
      </div>
    </div>
  );
};
