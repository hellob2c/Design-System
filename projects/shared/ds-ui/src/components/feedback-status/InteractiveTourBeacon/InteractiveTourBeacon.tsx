'use client';

import React, { useState } from 'react';
import styles from './InteractiveTourBeacon.module.css';

export interface InteractiveTourBeaconProps {
  className?: string;
}

export function InteractiveTourBeacon({ className = '' }: InteractiveTourBeaconProps) {
  const [open, setOpen] = useState(true);

  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.beacon} onClick={() => setOpen(!open)}>
        <span className={styles.ring} />
        <span className={styles.dot} />
      </div>
      {open && (
        <div className={styles.popover}>
          <div className={styles.pTitle}>✨ New Feature Spotlight</div>
          <p className={styles.pText}>You can now drag & re-order pipeline stages directly from the canvas!</p>
          <button type="button" className={styles.pBtn} onClick={() => setOpen(false)}>Got it</button>
        </div>
      )}
    </div>
  );
}
