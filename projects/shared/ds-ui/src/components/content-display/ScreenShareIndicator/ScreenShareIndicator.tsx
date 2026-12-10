'use client';

import React, { useState } from 'react';
import styles from './ScreenShareIndicator.module.css';

export interface ScreenShareIndicatorProps {
  presenter?: string;
  className?: string;
}

export function ScreenShareIndicator({ presenter = 'Elena (Lead Architect)', className = '' }: ScreenShareIndicatorProps) {
  const [sharing, setSharing] = useState(true);

  if (!sharing) {
    return <button type="button" className={styles.btn} onClick={() => setSharing(true)}>🖥️ Start Screen Share</button>;
  }

  return (
    <div className={`${styles.bar} ${className}`}>
      <span className={styles.dot} />
      <span className={styles.info}>Sharing Screen: {presenter}</span>
      <button type="button" className={styles.stopBtn} onClick={() => setSharing(false)}>Stop Sharing</button>
    </div>
  );
}
