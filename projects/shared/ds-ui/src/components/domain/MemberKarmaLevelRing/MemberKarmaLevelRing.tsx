'use client';

import React from 'react';
import styles from './MemberKarmaLevelRing.module.css';

export interface MemberKarmaLevelRingProps {
  currentLevel?: number;
  currentXp?: number;
  nextLevelXp?: number;
  levelTitle?: string;
  className?: string;
}

export function MemberKarmaLevelRing({
  currentLevel = 14,
  currentXp = 3420,
  nextLevelXp = 5000,
  levelTitle = 'Community Elder',
  className = '',
}: MemberKarmaLevelRingProps) {
  const percent = Math.min(100, Math.round((currentXp / nextLevelXp) * 100));
  const strokeDash = `${percent}, 100`;

  return (
    <div className={`${styles.container} ${className}`}>
      <div className={styles.ringWrapper}>
        <svg viewBox="0 0 36 36" className={styles.circularSvg}>
          <path
            className={styles.bgCircle}
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <path
            className={styles.fillCircle}
            strokeDasharray={strokeDash}
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
        </svg>
        <div className={styles.centerLevel}>
          <span className={styles.lvlPrefix}>LVL</span>
          <span className={styles.lvlNum}>{currentLevel}</span>
        </div>
      </div>

      <div className={styles.info}>
        <span className={styles.title}>{levelTitle}</span>
        <span className={styles.xpText}>{currentXp.toLocaleString()} / {nextLevelXp.toLocaleString()} XP</span>
        <span className={styles.pctText}>{percent}% to Level {currentLevel + 1}</span>
      </div>
    </div>
  );
}
