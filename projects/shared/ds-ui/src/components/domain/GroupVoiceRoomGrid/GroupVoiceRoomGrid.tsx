'use client';

import React from 'react';
import styles from './GroupVoiceRoomGrid.module.css';

export interface GroupVoiceRoomGridProps {
  className?: string;
}

export function GroupVoiceRoomGrid({ className = '' }: GroupVoiceRoomGridProps) {
  const speakers = [
    { name: 'Alex M.', speaking: true },
    { name: 'Clara R.', speaking: false },
    { name: 'DevBot', speaking: false }
  ];

  return (
    <div className={`${styles.wrap} ${className}`}>
      <span className={styles.label}>🔊 GENERAL VOICE ROOM (3 IN ROOM)</span>
      <div className={styles.grid}>
        {speakers.map((s) => (
          <div key={s.name} className={styles.userCard}>
            <div className={`${styles.avatar} ${s.speaking ? styles.speaking : ''}`}>
              👤
            </div>
            <span className={styles.name}>{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
