'use client';

import React, { useState } from 'react';
import styles from './MuteUnmuteControlBadge.module.css';

export interface MuteUnmuteControlBadgeProps {
  initialMuted?: boolean;
  initialDeafened?: boolean;
  onMuteChange?: (muted: boolean) => void;
  className?: string;
}

export function MuteUnmuteControlBadge({
  initialMuted = false,
  initialDeafened = false,
  onMuteChange,
  className = '',
}: MuteUnmuteControlBadgeProps) {
  const [isMuted, setIsMuted] = useState(initialMuted);
  const [isDeafened, setIsDeafened] = useState(initialDeafened);

  const toggleMic = () => {
    const next = !isMuted;
    setIsMuted(next);
    onMuteChange?.(next);
  };

  const toggleDeafen = () => {
    setIsDeafened((prev) => !prev);
    if (!isDeafened) {
      setIsMuted(true);
    }
  };

  return (
    <div className={`${styles.badgeWrapper} ${className}`}>
      <div className={`${styles.pill} ${isMuted ? styles.pillMuted : styles.pillLive}`}>
        <button
          className={`${styles.iconBtn} ${isMuted ? styles.btnMuted : ''}`}
          onClick={toggleMic}
          aria-label={isMuted ? 'Unmute microphone' : 'Mute microphone'}
          title={isMuted ? 'Microphone Muted' : 'Microphone Live'}
        >
          {isMuted ? '🔇' : '🎙️'}
        </button>

        <div className={styles.statusSection}>
          <span className={styles.statusLabel}>
            {isMuted ? 'Muted' : 'Speaking'}
          </span>
          <div className={styles.waveform}>
            <span className={`${styles.bar} ${!isMuted ? styles.animBar1 : ''}`} />
            <span className={`${styles.bar} ${!isMuted ? styles.animBar2 : ''}`} />
            <span className={`${styles.bar} ${!isMuted ? styles.animBar3 : ''}`} />
          </div>
        </div>

        <button
          className={`${styles.iconBtn} ${isDeafened ? styles.btnDeafened : ''}`}
          onClick={toggleDeafen}
          aria-label={isDeafened ? 'Undeafen audio' : 'Deafen audio'}
          title={isDeafened ? 'Deafened' : 'Audio On'}
        >
          {isDeafened ? '🔕' : '🎧'}
        </button>
      </div>
    </div>
  );
}
