'use client';

import React, { useState } from 'react';
import styles from './ModerationQueueCard.module.css';

export interface ModerationQueueCardProps {
  id?: string;
  authorName?: string;
  authorAvatar?: string;
  contentType?: 'Post' | 'Comment' | 'Image';
  snippet?: string;
  flagReason?: string;
  flagCount?: number;
  reportedTime?: string;
  onApprove?: () => void;
  onRemove?: () => void;
  onMuteUser?: () => void;
  className?: string;
}

export function ModerationQueueCard({
  id = 'mod-1',
  authorName = 'CryptoSpam99',
  authorAvatar = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop',
  contentType = 'Post',
  snippet = '🚀 Send 0.1 ETH to receive 1.0 ETH back instantly! Check out our new presale site at http://example-phish.net 🔥',
  flagReason = 'Spam & Suspicious Links',
  flagCount = 7,
  reportedTime = '12m ago',
  onApprove,
  onRemove,
  onMuteUser,
  className = '',
}: ModerationQueueCardProps) {
  const [resolved, setResolved] = useState<'approved' | 'removed' | null>(null);

  const handleApprove = () => {
    setResolved('approved');
    onApprove?.();
  };

  const handleRemove = () => {
    setResolved('removed');
    onRemove?.();
  };

  if (resolved) {
    return (
      <div className={`${styles.resolvedCard} ${className}`}>
        <span>
          {resolved === 'approved' ? '✅ Item Approved & Restored' : '🗑️ Item Removed & Author Warned'}
        </span>
      </div>
    );
  }

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.header}>
        <div className={styles.userRow}>
          <img src={authorAvatar} alt={authorName} className={styles.avatar} />
          <div>
            <div className={styles.authorName}>{authorName}</div>
            <div className={styles.meta}>{contentType} • Reported {reportedTime}</div>
          </div>
        </div>
        <div className={styles.flagBadge}>
          🚩 {flagCount} reports
        </div>
      </div>

      <div className={styles.reasonBox}>
        <span className={styles.reasonLabel}>Flagged for:</span>
        <span className={styles.reasonValue}>{flagReason}</span>
      </div>

      <div className={styles.snippetBox}>
        "{snippet}"
      </div>

      <div className={styles.actions}>
        <button className={styles.approveBtn} onClick={handleApprove}>
          Keep Content
        </button>
        <button className={styles.removeBtn} onClick={handleRemove}>
          Remove Post
        </button>
        <button className={styles.muteBtn} onClick={onMuteUser} title="Timeout author">
          Ban User
        </button>
      </div>
    </div>
  );
}
