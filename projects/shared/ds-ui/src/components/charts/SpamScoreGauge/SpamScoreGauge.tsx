'use client';

import React from 'react';
import styles from './SpamScoreGauge.module.css';

export interface SpamScoreGaugeProps {
  score?: number; // 0 to 100
  riskLevel?: 'Low' | 'Medium' | 'High' | 'Severe';
  reasons?: string[];
  className?: string;
}

export function SpamScoreGauge({
  score = 78,
  riskLevel = 'High',
  reasons = ['Unverified account created <1h ago', 'Contains shortened outbound affiliate links', 'Mass duplicate messages posted in 3 rooms'],
  className = '',
}: SpamScoreGaugeProps) {
  const getColor = (s: number) => {
    if (s < 30) return '#10b981';
    if (s < 60) return '#f59e0b';
    return '#ef4444';
  };

  const strokeColor = getColor(score);
  const strokeDash = `${score}, 100`;

  return (
    <div className={`${styles.gaugeCard} ${className}`}>
      <div className={styles.topRow}>
        <div className={styles.gaugeWrapper}>
          <svg viewBox="0 0 36 36" className={styles.circularChart}>
            <path
              className={styles.circleBg}
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className={styles.circle}
              strokeDasharray={strokeDash}
              stroke={strokeColor}
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <div className={styles.centerText}>
            <span className={styles.scoreVal}>{score}</span>
            <span className={styles.scorePct}>%</span>
          </div>
        </div>

        <div className={styles.scoreSummary}>
          <span className={styles.title}>Spam Probability</span>
          <div className={styles.riskBadge} style={{ color: strokeColor, borderColor: strokeColor }}>
            ● {riskLevel} Risk
          </div>
          <span className={styles.caption}>Triggered automated quarantine review</span>
        </div>
      </div>

      <div className={styles.reasonsBox}>
        <span className={styles.reasonsTitle}>Automated Flags Detected:</span>
        <ul className={styles.reasonsList}>
          {reasons.map((r, i) => (
            <li key={i} className={styles.reasonItem}>⚠️ {r}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
