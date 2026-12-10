'use client';

import React, { useState } from 'react';
import styles from './GroupInviteModalCard.module.css';

export interface GroupInviteModalCardProps {
  inviteUrl?: string;
  className?: string;
}

export function GroupInviteModalCard({
  inviteUrl = 'https://community.internal/invite/react-core-88x',
  className = ''
}: GroupInviteModalCardProps) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>Invite Teammates to Group</span>
        <span className={styles.badge}>Expires in 7 days</span>
      </div>
      <div className={styles.inputRow}>
        <input className={styles.input} readOnly value={inviteUrl} />
        <button type="button" className={styles.copyBtn} onClick={copy}>
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      <span className={styles.hint}>Anyone with this secret link can view threads & join live stages.</span>
    </div>
  );
}
