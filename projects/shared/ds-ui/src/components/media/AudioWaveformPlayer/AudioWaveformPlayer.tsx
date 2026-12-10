'use client';

import React, { useState } from 'react';
import styles from './AudioWaveformPlayer.module.css';

export function AudioWaveformPlayer() {
  const [playing, setPlaying] = useState(false);
  const bars = [4, 8, 14, 22, 18, 12, 26, 32, 28, 16, 20, 24, 18, 10, 6];

  return (
    <div className={styles.box}>
      <button className={styles.playBtn} onClick={() => setPlaying(!playing)}>
        {playing ? '⏸' : '▶'}
      </button>
      <div className={styles.waveform}>
        {bars.map((h, i) => (
          <span
            key={i}
            className={styles.bar}
            style={{ height: `${h}px`, background: i < 7 ? '#38bdf8' : '#334155' }}
          />
        ))}
      </div>
      <span className={styles.time}>01:24 / 03:40</span>
    </div>
  );
}
