'use client';

import React from 'react';
import styles from './LiveStreamChatOverlay.module.css';

export interface LiveStreamChatOverlayProps {
  className?: string;
}

export function LiveStreamChatOverlay({ className = '' }: LiveStreamChatOverlayProps) {
  const messages = [
    { user: 'pixel_coder', sub: true, text: 'Is this using Turbopack HMR?' },
    { user: 'rust_ace', sub: false, text: 'Look at that memory usage! ⚡' }
  ];

  return (
    <div className={`${styles.chat} ${className}`}>
      {messages.map((m, i) => (
        <div key={i} className={styles.msgRow}>
          {m.sub && <span className={styles.subBadge}>SUB</span>}
          <span className={styles.user}>{m.user}:</span>
          <span className={styles.text}>{m.text}</span>
        </div>
      ))}
    </div>
  );
}
