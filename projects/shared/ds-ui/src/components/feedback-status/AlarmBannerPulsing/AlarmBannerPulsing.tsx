'use client';
import React from 'react';
import styles from './AlarmBannerPulsing.module.css';

export interface AlarmBannerPulsingProps {
  alarmText?: string;
  level?: 'critical' | 'warning';
}

export const AlarmBannerPulsing: React.FC<AlarmBannerPulsingProps> = ({
  alarmText = 'Furnace Cooling Circuit Pressure Warning',
  level = 'critical'
}) => {
  return (
    <div className={[styles.banner, styles[level]].join(' ')}>
      <span className={styles.pulseDot} />
      <span className={styles.text}>{alarmText}</span>
      <button type="button" className={styles.ackBtn}>Acknowledge</button>
    </div>
  );
};
