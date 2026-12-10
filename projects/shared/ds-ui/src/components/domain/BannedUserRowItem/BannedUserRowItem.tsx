'use client';

import React, { useState } from 'react';
import styles from './BannedUserRowItem.module.css';

export interface BannedUserRowItemProps {
  name?: string;
  handle?: string;
  avatarUrl?: string;
  reason?: string;
  banDate?: string;
  onUnban?: () => void;
  className?: string;
}

export function BannedUserRowItem({
  name = 'Viktor Thorne',
  handle = '@vik_shadow',
  avatarUrl = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop',
  reason = 'Repeated spam links & severe rule #3 violation',
  banDate = 'Nov 12, 2026',
  onUnban,
  className = '',
}: BannedUserRowItemProps) {
  const [unbanned, setUnbanned] = useState(false);

  const handleUnban = () => {
    setUnbanned(true);
    onUnban?.();
  };

  return (
    <div className={`${styles.row} ${unbanned ? styles.unbannedRow : ''} ${className}`}>
      <img src={avatarUrl} alt={name} className={styles.avatar} />
      <div className={styles.info}>
        <div className={styles.titleRow}>
          <span className={styles.name}>{name}</span>
          <span className={styles.handle}>{handle}</span>
          <span className={styles.banBadge}>BANNED</span>
        </div>
        <p className={styles.reason}>Reason: {reason}</p>
        <span className={styles.date}>Banned on {banDate}</span>
      </div>

      <button
        className={`${styles.unbanBtn} ${unbanned ? styles.unbannedBtn : ''}`}
        onClick={handleUnban}
        disabled={unbanned}
      >
        {unbanned ? '✓ Restored' : 'Revoke Ban'}
      </button>
    </div>
  );
}
