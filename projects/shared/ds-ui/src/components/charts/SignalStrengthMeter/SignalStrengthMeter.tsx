'use client';
import React from 'react';
import styles from './SignalStrengthMeter.module.css';

export interface SignalStrengthMeterProps {
  bars?: number; // 1-5
  label?: string;
  dbm?: string;
}

export const SignalStrengthMeter: React.FC<SignalStrengthMeterProps> = ({
  bars = 4,
  label = 'Plant LoRa Gateway',
  dbm = '-68 dBm'
}) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.bars}>
        {[1, 2, 3, 4, 5].map(b => (
          <div
            key={b}
            className={[styles.bar, b <= bars ? styles.active : ''].join(' ')}
            style={{ height: b * 4 + 4 }}
          />
        ))}
      </div>
      <div className={styles.info}>
        <span className={styles.name}>{label}</span>
        <span className={styles.dbm}>{dbm}</span>
      </div>
    </div>
  );
};
