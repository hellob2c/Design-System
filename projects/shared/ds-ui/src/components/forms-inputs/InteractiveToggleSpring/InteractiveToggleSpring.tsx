'use client';

import React, { useState } from 'react';
import styles from './InteractiveToggleSpring.module.css';

export interface InteractiveToggleSpringProps {
  className?: string;
}

export function InteractiveToggleSpring({ className = '' }: InteractiveToggleSpringProps) {
  const [on, setOn] = useState(true);

  return (
    <div className={`${styles.wrap} ${className}`} onClick={() => setOn(!on)}>
      <div className={`${styles.track} ${on ? styles.trackOn : ''}`}>
        <div className={`${styles.thumb} ${on ? styles.thumbOn : ''}`} />
      </div>
      <span className={styles.label}>{on ? 'Enabled' : 'Disabled'}</span>
    </div>
  );
}
