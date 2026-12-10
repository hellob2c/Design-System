'use client';

import React from 'react';
import styles from './GroupGoalProgressMeter.module.css';

export interface GroupGoalProgressMeterProps {
  goalTitle?: string;
  currentAmount?: number;
  targetAmount?: number;
  backersCount?: number;
  daysRemaining?: number;
  className?: string;
}

export function GroupGoalProgressMeter({
  goalTitle = 'Community Hackathon Prize Pool 🏆',
  currentAmount = 7450,
  targetAmount = 10000,
  backersCount = 184,
  daysRemaining = 6,
  className = '',
}: GroupGoalProgressMeterProps) {
  const percent = Math.min(100, Math.round((currentAmount / targetAmount) * 100));

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.header}>
        <h4 className={styles.title}>{goalTitle}</h4>
        <span className={styles.pct}>{percent}% funded</span>
      </div>

      <div className={styles.barBg}>
        <div className={styles.barFill} style={{ width: `${percent}%` }} />
      </div>

      <div className={styles.metricsRow}>
        <div className={styles.metric}>
          <span className={styles.val}>${currentAmount.toLocaleString()}</span>
          <span className={styles.lbl}>raised of ${targetAmount.toLocaleString()}</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.val}>{backersCount}</span>
          <span className={styles.lbl}>backers</span>
        </div>
        <div className={styles.metric}>
          <span className={styles.val}>{daysRemaining}d</span>
          <span className={styles.lbl}>left</span>
        </div>
      </div>
    </div>
  );
}
