import React from 'react';
import styles from './ErrorRateSpikeAlert.module.css';

export interface ErrorRateSpikeAlertProps {
  currentRate?: number;
  baselineRate?: number;
  service?: string;
}

export function ErrorRateSpikeAlert({
  currentRate = 2.45,
  baselineRate = 0.08,
  service = 'payments-edge-api'
}: ErrorRateSpikeAlertProps) {
  const isSpike = currentRate > baselineRate * 5;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.serviceName}>
          <span className={styles.icon}>⚠️</span>
          <span>{service}</span>
        </div>
        <span className={isSpike ? styles.badgeDanger : styles.badgeNormal}>
          {isSpike ? 'CRITICAL SPIKE' : 'NORMAL'}
        </span>
      </div>
      <div className={styles.metrics}>
        <div>
          <span className={styles.lbl}>Current 5xx Rate: </span>
          <span className={styles.val}>{currentRate}%</span>
        </div>
        <div>
          <span className={styles.lbl}>30-Day Mean: </span>
          <span className={styles.baseVal}>{baselineRate}%</span>
        </div>
      </div>
    </div>
  );
}
