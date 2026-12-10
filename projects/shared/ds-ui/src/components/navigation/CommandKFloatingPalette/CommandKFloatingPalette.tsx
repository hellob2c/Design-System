'use client';

import React, { useState } from 'react';
import styles from './CommandKFloatingPalette.module.css';

export interface CommandKFloatingPaletteProps {
  className?: string;
}

export function CommandKFloatingPalette({ className = '' }: CommandKFloatingPaletteProps) {
  const [q, setQ] = useState('');

  const actions = [
    { icon: '🚀', title: 'Deploy to Edge (Production)' },
    { icon: '🔑', title: 'Rotate API Secret Key' },
    { icon: '👥', title: 'Invite Workspace Member' }
  ];

  return (
    <div className={`${styles.palette} ${className}`}>
      <div className={styles.searchRow}>
        <span className={styles.icon}>🔍</span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Type a command or search actions..."
          className={styles.input}
        />
        <kbd className={styles.esc}>ESC</kbd>
      </div>
      <div className={styles.list}>
        {actions.map((a) => (
          <div key={a.title} className={styles.item}>
            <span>{a.icon}</span>
            <span className={styles.title}>{a.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
