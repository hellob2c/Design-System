'use client';

import React, { useState } from 'react';
import styles from './GroupJoinRequestCard.module.css';

export interface GroupJoinRequestCardProps {
  userName?: string;
  userRole?: string;
  reason?: string;
  className?: string;
}

export function GroupJoinRequestCard({
  userName = 'Marcus Vance',
  userRole = 'Senior Cloud Architect @ Stripe',
  reason = 'Looking to collaborate on high-concurrency Node.js microservices and WebRTC audio rooms.',
  className = ''
}: GroupJoinRequestCardProps) {
  const [decision, setDecision] = useState<'approved' | 'rejected' | null>(null);

  if (decision) {
    return (
      <div className={`${styles.card} ${className}`}>
        <span className={decision === 'approved' ? styles.msgApp : styles.msgRej}>
          {decision === 'approved' ? `✓ ${userName} admitted to group` : `✕ Request declined`}
        </span>
      </div>
    );
  }

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.header}>
        <div className={styles.userCol}>
          <span className={styles.name}>{userName}</span>
          <span className={styles.role}>{userRole}</span>
        </div>
        <span className={styles.time}>Requested 5m ago</span>
      </div>
      <p className={styles.reason}>&quot;{reason}&quot;</p>
      <div className={styles.btnRow}>
        <button type="button" className={styles.rejBtn} onClick={() => setDecision('rejected')}>
          Decline
        </button>
        <button type="button" className={styles.appBtn} onClick={() => setDecision('approved')}>
          Approve Member
        </button>
      </div>
    </div>
  );
}
