'use client';

import React from 'react';
import styles from './GroupBannerCover.module.css';

export interface GroupBannerCoverProps {
  groupName?: string;
  isVerified?: boolean;
  className?: string;
}

export function GroupBannerCover({
  groupName = 'Next.js & React Core Builders',
  isVerified = true,
  className = ''
}: GroupBannerCoverProps) {
  return (
    <div className={`${styles.banner} ${className}`}>
      <div className={styles.overlay} />
      <div className={styles.content}>
        <div className={styles.topRow}>
          <span className={styles.statusPill}>● ACTIVE NOW</span>
          <button type="button" className={styles.editBtn}>📷 Change Banner</button>
        </div>
        <div className={styles.info}>
          <h3 className={styles.title}>
            {groupName} {isVerified && <span className={styles.verified} title="Verified Community">☑</span>}
          </h3>
          <span className={styles.sub}>Official Developer Hub & Technical Discussions</span>
        </div>
      </div>
    </div>
  );
}
