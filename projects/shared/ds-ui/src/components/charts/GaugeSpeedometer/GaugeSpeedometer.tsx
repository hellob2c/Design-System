'use client';
import React from 'react';
import styles from './GaugeSpeedometer.module.css';

export interface GaugeSpeedometerProps {
  value?: number; // 0 to 100
  label?: string;
  unit?: string;
}

export const GaugeSpeedometer: React.FC<GaugeSpeedometerProps> = ({
  value = 74,
  label = 'Furnace Line Speed',
  unit = 'm/min'
}) => {
  // Angle from -90deg to +90deg
  const angle = -90 + (value / 100) * 180;

  return (
    <div className={styles.wrapper}>
      <div className={styles.meterBox}>
        <svg viewBox="0 0 100 55" className={styles.arcSvg}>
          <path
            d="M 10 50 A 40 40 0 0 1 90 50"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M 10 50 A 40 40 0 0 1 90 50"
            fill="none"
            stroke="url(#speedoGrad)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray="126"
            strokeDashoffset={126 - (126 * value) / 100}
          />
          <defs>
            <linearGradient id="speedoGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="70%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>
          <g transform="translate(50, 50)">
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="-32"
              stroke="#0f172a"
              strokeWidth="2.5"
              strokeLinecap="round"
              transform={`rotate(${angle})`}
            />
            <circle cx="0" cy="0" r="4" fill="#0f172a" />
          </g>
        </svg>
      </div>
      <div className={styles.readout}>
        <span className={styles.val}>{value}</span>
        <span className={styles.unit}>{unit}</span>
      </div>
      <span className={styles.label}>{label}</span>
    </div>
  );
};
