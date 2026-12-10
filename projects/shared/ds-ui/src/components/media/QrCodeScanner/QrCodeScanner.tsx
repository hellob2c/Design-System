'use client';
import React, { useState } from 'react';
import styles from './QrCodeScanner.module.css';

export interface QrCodeScannerProps {
  onScan?: (code: string) => void;
}

export const QrCodeScanner: React.FC<QrCodeScannerProps> = ({ onScan }) => {
  const [scanning, setScanning] = useState(true);

  return (
    <div className={styles.wrapper}>
      <div className={styles.viewfinder}>
        <div className={styles.cornerTL} />
        <div className={styles.cornerTR} />
        <div className={styles.cornerBL} />
        <div className={styles.cornerBR} />
        {scanning && <div className={styles.laser} />}
      </div>
      <span className={styles.hint}>Aim at material QR code on bundle</span>
    </div>
  );
};
