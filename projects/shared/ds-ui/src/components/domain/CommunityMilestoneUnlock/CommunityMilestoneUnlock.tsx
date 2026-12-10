'use client';

import React, { useState } from 'react';
import styles from './CommunityMilestoneUnlock.module.css';

export interface CommunityMilestoneUnlockProps {
  milestoneTitle?: string;
  memberCount?: string;
  unlockedPerks?: string[];
  className?: string;
}

export function CommunityMilestoneUnlock({
  milestoneTitle = 'Level 5 Community Achieved! 🎉',
  memberCount = '50,000 Members',
  unlockedPerks = [
    'Custom emoji slots upgraded to 250',
    'High-fidelity 384kbps stage audio enabled',
    'Custom server invite banner & vanity link unlocked',
  ],
  className = '',
}: CommunityMilestoneUnlockProps) {
  const [celebrated, setCelebrated] = useState(false);

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.confettiHeader}>
        <span className={styles.trophy}>🏆</span>
      </div>

      <div className={styles.content}>
        <span className={styles.memberTag}>{memberCount}</span>
        <h3 className={styles.title}>{milestoneTitle}</h3>
        <p className={styles.desc}>
          Thanks to everyone's incredible energy and participation, we just unlocked new server perks!
        </p>

        <div className={styles.perksList}>
          {unlockedPerks.map((p, idx) => (
            <div key={idx} className={styles.perk}>
              <span className={styles.unlockIcon}>✨</span>
              <span>{p}</span>
            </div>
          ))}
        </div>

        <button
          className={`${styles.cheerBtn} ${celebrated ? styles.cheered : ''}`}
          onClick={() => setCelebrated(!celebrated)}
        >
          {celebrated ? '🥳 Cheered Together!' : '🎊 Send Cheers (+10 XP)'}
        </button>
      </div>
    </div>
  );
}
