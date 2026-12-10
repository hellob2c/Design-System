'use client';

import React, { useState } from 'react';
import styles from './StickyAnnouncementDrawer.module.css';

export function StickyAnnouncementDrawer() {
  const [closed, setClosed] = useState(false);
  if (closed) return null;

  return (
    <div className={styles.banner}>
      <span className={styles.sparkle}>🎉</span>
      <span className={styles.text}>Next.js 16.4 Engine now active! Experience 3x faster compilation.</span>
      <button className={styles.close} onClick={() => setClosed(true)}>✕</button>
    </div>
  );
}
