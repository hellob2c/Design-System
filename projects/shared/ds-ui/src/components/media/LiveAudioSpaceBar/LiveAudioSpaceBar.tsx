'use client';

import React from 'react';
import styles from './LiveAudioSpaceBar.module.css';

export interface LiveAudioSpaceBarProps {
  className?: string;
}

export function LiveAudioSpaceBar({ className = '' }: LiveAudioSpaceBarProps) {
  return (
    <div className={`${styles.bar} ${className}`}>
      <span className={styles.liveTag}>LIVE STAGE</span>
      <div className={styles.avatars}>
        <span className={styles.speaker}>🎙️ Dan</span>
        <span className={styles.listener}>Sophie</span>
        <span className={styles.listener}>+84</span>
      </div>
      <button type="button" className={styles.listenBtn}>Listen In</button>
    </div>
  );
}
