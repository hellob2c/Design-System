'use client';

import React, { useState } from 'react';
import styles from './GroupTopicTagCloud.module.css';

export interface GroupTopicTagCloudProps {
  className?: string;
}

export function GroupTopicTagCloud({ className = '' }: GroupTopicTagCloudProps) {
  const [selected, setSelected] = useState('Turbopack');
  const tags = [
    { name: 'Turbopack', count: 184 },
    { name: 'Server Actions', count: 92 },
    { name: 'MCP Protocols', count: 64 },
    { name: 'Vector DB', count: 48 },
    { name: 'WebSockets', count: 35 }
  ];

  return (
    <div className={`${styles.box} ${className}`}>
      <span className={styles.header}>COMMUNITY HOT TOPICS</span>
      <div className={styles.chips}>
        {tags.map((t) => (
          <button
            key={t.name}
            type="button"
            className={`${styles.chip} ${selected === t.name ? styles.chipActive : ''}`}
            onClick={() => setSelected(t.name)}
          >
            <span>#{t.name}</span>
            <span className={styles.count}>{t.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
