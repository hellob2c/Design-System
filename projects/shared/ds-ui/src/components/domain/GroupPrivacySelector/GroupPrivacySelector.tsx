'use client';

import React, { useState } from 'react';
import styles from './GroupPrivacySelector.module.css';

export interface GroupPrivacySelectorProps {
  className?: string;
}

export function GroupPrivacySelector({ className = '' }: GroupPrivacySelectorProps) {
  const [selected, setSelected] = useState<'public' | 'private' | 'secret'>('public');

  const options = [
    { id: 'public', title: '🌐 Public Group', desc: 'Anyone can discover, view threads, and join directly.' },
    { id: 'private', title: '🔒 Private (Restricted)', desc: 'Only approved members can view discussions and media.' },
    { id: 'secret', title: '👁️ Hidden / Stealth', desc: 'Invisible in search; accessible exclusively via invitation.' }
  ];

  return (
    <div className={`${styles.wrap} ${className}`}>
      <span className={styles.label}>GROUP PRIVACY SETTINGS</span>
      <div className={styles.list}>
        {options.map((opt) => {
          const isAct = selected === opt.id;
          return (
            <div
              key={opt.id}
              className={`${styles.card} ${isAct ? styles.cardActive : ''}`}
              onClick={() => setSelected(opt.id as any)}
            >
              <div className={styles.cTitle}>{opt.title}</div>
              <div className={styles.cDesc}>{opt.desc}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
