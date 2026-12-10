'use client';

import React, { useState } from 'react';
import styles from './ConfettiBlast.module.css';

export interface ConfettiBlastProps {
  className?: string;
}

export function ConfettiBlast({ className = '' }: ConfettiBlastProps) {
  const [active, setActive] = useState(false);

  const blast = () => {
    setActive(true);
    setTimeout(() => setActive(false), 900);
  };

  return (
    <div className={`${styles.wrap} ${className}`}>
      {active && (
        <div className={styles.particles}>
          <span className={`${styles.p} ${styles.p1}`} />
          <span className={`${styles.p} ${styles.p2}`} />
          <span className={`${styles.p} ${styles.p3}`} />
          <span className={`${styles.p} ${styles.p4}`} />
          <span className={`${styles.p} ${styles.p5}`} />
        </div>
      )}
      <button type="button" className={styles.btn} onClick={blast}>
        🎉 Trigger Celebration
      </button>
    </div>
  );
}
