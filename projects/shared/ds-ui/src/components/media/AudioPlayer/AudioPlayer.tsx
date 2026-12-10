'use client';

import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './AudioPlayer.module.css';

export interface AudioPlayerProps {
  title: string;
  artist?: string;
  duration?: string;
  src?: string;
  className?: string;
}

export function AudioPlayer({ title, artist, duration = '02:45', src, className }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {});
      }
    }
    setIsPlaying((p) => !p);
  };

  return (
    <div className={cn(styles.player, className)}>
      {src && (
        <audio
          ref={audioRef}
          src={src}
          onEnded={() => setIsPlaying(false)}
          preload="metadata"
        />
      )}
      <button
        type="button"
        className={styles.playBtn}
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause audio' : 'Play audio'}
      >
        {isPlaying ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="4" width="4" height="16" />
            <rect x="14" y="4" width="4" height="16" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
        )}
      </button>
      <div className={styles.trackInfo}>
        <span className={styles.title}>{title} {artist && `— ${artist}`}</span>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: isPlaying ? '45%' : '0%' }} />
        </div>
        <span className={styles.time}>{isPlaying ? '01:14 / ' : ''}{duration}</span>
      </div>
    </div>
  );
}

