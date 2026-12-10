'use client';

import React, { useState } from 'react';
import styles from './DirectMessageRequestBadge.module.css';

export interface DirectMessageRequestBadgeProps {
  senderName?: string;
  senderAvatar?: string;
  mutualGroupsCount?: number;
  previewMessage?: string;
  onAccept?: () => void;
  onDecline?: () => void;
  className?: string;
}

export function DirectMessageRequestBadge({
  senderName = 'Elena Rostova',
  senderAvatar = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop',
  mutualGroupsCount = 3,
  previewMessage = 'Hey! Loved your presentation in the stage room earlier, wanted to ask about...',
  onAccept,
  onDecline,
  className = '',
}: DirectMessageRequestBadgeProps) {
  const [status, setStatus] = useState<'pending' | 'accepted' | 'declined'>('pending');

  const handleAccept = () => {
    setStatus('accepted');
    onAccept?.();
  };

  const handleDecline = () => {
    setStatus('declined');
    onDecline?.();
  };

  if (status !== 'pending') {
    return (
      <div className={`${styles.resolvedCard} ${className}`}>
        <span>{status === 'accepted' ? '✓ Message Request Accepted' : '✕ Message Request Declined'}</span>
      </div>
    );
  }

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.header}>
        <img src={senderAvatar} alt={senderName} className={styles.avatar} />
        <div className={styles.senderInfo}>
          <span className={styles.name}>{senderName}</span>
          <span className={styles.mutual}>{mutualGroupsCount} mutual groups</span>
        </div>
        <span className={styles.badge}>DM Request</span>
      </div>

      <p className={styles.preview}>"{previewMessage}"</p>

      <div className={styles.btnRow}>
        <button className={styles.declineBtn} onClick={handleDecline}>Decline</button>
        <button className={styles.acceptBtn} onClick={handleAccept}>Accept Message</button>
      </div>
    </div>
  );
}
