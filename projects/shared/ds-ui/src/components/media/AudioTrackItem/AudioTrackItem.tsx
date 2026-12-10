'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './AudioTrackItem.module.css';

export interface AudioTrackItemProps {
  number: number;
  title: string;
  duration: string;
  className?: string;
}

export function AudioTrackItem({ number, title, duration, className }: AudioTrackItemProps) {
  const [play, setPlay] = useState(false);
  return (
    <div className={cn(styles.track, play && styles.playing, className)}>
      <span className={styles.num}>{number}</span>
      <button type="button" className={styles.btn} onClick={() => setPlay(!play)}>
        {play ? '❚❚' : '▶'}
      </button>
      <span className={styles.title}>{title}</span>
      <span className={styles.duration}>{duration}</span>
    </div>
  );
}
