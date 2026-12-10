'use client';

import React, { useState } from 'react';
import styles from './VideoTimestampMarkers.module.css';

export function VideoTimestampMarkers() {
  const [active, setActive] = useState('02:15');
  const chapters = [
    { time: '00:00', title: 'Intro' },
    { time: '02:15', title: 'Architecture' },
    { time: '05:40', title: 'Benchmarking' },
    { time: '08:20', title: 'Summary' }
  ];

  return (
    <div className={styles.box}>
      <div className={styles.title}>Video Key Chapters</div>
      <div className={styles.chips}>
        {chapters.map((c) => (
          <button
            key={c.time}
            className={active === c.time ? styles.activeChip : styles.chip}
            onClick={() => setActive(c.time)}
          >
            <span className={styles.time}>{c.time}</span>
            <span>{c.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
