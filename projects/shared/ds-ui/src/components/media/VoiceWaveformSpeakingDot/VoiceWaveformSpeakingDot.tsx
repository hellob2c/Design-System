'use client';

import React, { useState } from 'react';
import styles from './VoiceWaveformSpeakingDot.module.css';

export interface VoiceWaveformSpeakingDotProps {
  avatarUrl?: string;
  name?: string;
  isSpeaking?: boolean;
  className?: string;
}

export function VoiceWaveformSpeakingDot({
  avatarUrl = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
  name = 'Alex Morgan',
  isSpeaking: defaultSpeaking = true,
  className = '',
}: VoiceWaveformSpeakingDotProps) {
  const [speaking, setSpeaking] = useState(defaultSpeaking);

  return (
    <div className={`${styles.card} ${className}`} onClick={() => setSpeaking(!speaking)}>
      <div className={styles.avatarWrapper}>
        {speaking && (
          <>
            <span className={`${styles.ripple} ${styles.ripple1}`} />
            <span className={`${styles.ripple} ${styles.ripple2}`} />
          </>
        )}
        <img
          src={avatarUrl}
          alt={name}
          className={`${styles.avatar} ${speaking ? styles.avatarSpeaking : ''}`}
        />
        <div className={`${styles.micBadge} ${speaking ? styles.micActive : styles.micInactive}`}>
          {speaking ? '🎙️' : '🔇'}
        </div>
      </div>
      <div className={styles.info}>
        <span className={styles.name}>{name}</span>
        <span className={styles.status}>{speaking ? '🟢 Speaking...' : '⚪ Silent'}</span>
      </div>
      <span className={styles.hint}>Click to toggle state</span>
    </div>
  );
}
