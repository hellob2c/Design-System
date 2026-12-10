'use client';

import React, { useState } from 'react';
import styles from './GroupInviteRewardTracker.module.css';

export interface Milestone {
  invites: number;
  reward: string;
}

export interface GroupInviteRewardTrackerProps {
  currentInvites?: number;
  milestones?: Milestone[];
  inviteCode?: string;
  className?: string;
}

export function GroupInviteRewardTracker({
  currentInvites = 7,
  milestones = [
    { invites: 3, reward: 'Custom Role Color' },
    { invites: 5, reward: 'Exclusive VIP Stage Access' },
    { invites: 10, reward: 'Official Community Merch Pack' },
  ],
  inviteCode = 'https://community.app/join?ref=ALICE99',
  className = '',
}: GroupInviteRewardTrackerProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const nextMilestone = milestones.find((m) => m.invites > currentInvites) || milestones[milestones.length - 1];

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.header}>
        <div>
          <h4 className={styles.title}>Invite Friends, Earn Perks</h4>
          <span className={styles.subtitle}>{currentInvites} friends joined through your link</span>
        </div>
        <span className={styles.giftIcon}>🎁</span>
      </div>

      <div className={styles.milestonesList}>
        {milestones.map((m) => {
          const reached = currentInvites >= m.invites;
          return (
            <div key={m.invites} className={`${styles.milestoneItem} ${reached ? styles.reached : ''}`}>
              <span className={styles.mBadge}>{reached ? '✓' : `${m.invites}`}</span>
              <span className={styles.mReward}>{m.reward}</span>
              <span className={styles.mReq}>{m.invites} invites</span>
            </div>
          );
        })}
      </div>

      <div className={styles.linkRow}>
        <input type="text" readOnly value={inviteCode} className={styles.linkInput} />
        <button className={styles.copyBtn} onClick={handleCopy}>
          {copied ? '✓ Copied' : 'Copy Link'}
        </button>
      </div>
    </div>
  );
}
