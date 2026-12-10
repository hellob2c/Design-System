'use client';

import React, { useState } from 'react';
import styles from './NotificationBadgeJiggle.module.css';

export interface NotificationBadgeJiggleProps {
  className?: string;
}

export function NotificationBadgeJiggle({ className = '' }: NotificationBadgeJiggleProps) {
  const [jiggling, setJiggling] = useState(false);

  const ring = () => {
    setJiggling(true);
    setTimeout(() => setJiggling(false), 600);
  };

  return (
    <div className={`${styles.wrap} ${className}`} onClick={ring}>
      <span className={`${styles.bell} ${jiggling ? styles.bellJiggle : ''}`}>🔔</span>
      <span className={styles.dot} />
    </div>
  );
}
