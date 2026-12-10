'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './AudioWaveform.module.css';

export interface AudioWaveformProps {
  bars?: number[];
  className?: string;
}

export function AudioWaveform({
  bars = [15, 30, 45, 20, 60, 80, 50, 90, 70, 40, 25, 65, 85, 30, 45, 20, 50],
  className,
}: AudioWaveformProps) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={cn(styles.wrapper, className)}>
      <button
        type="button"
        className={styles.playBtn}
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? 'Pause' : 'Play'}
      >
        {playing ? '❚❚' : '▶'}
      </button>
      <div className={styles.barsWrap}>
        {bars.map((h, i) => (
          <div
            key={i}
            className={cn(styles.bar, playing && styles.activeBar)}
            style={{
              height: `${h}%`,
              animationDelay: `${i * 0.05}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
