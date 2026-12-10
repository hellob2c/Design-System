import React from 'react';
import Image from 'next/image';
import { cn } from '../../../utils/cn';
import styles from './VideoPreviewCard.module.css';

export interface VideoPreviewCardProps {
  poster?: string;
  title: string;
  duration: string;
  onPlay?: () => void;
  className?: string;
}

export function VideoPreviewCard({
  poster = '/images/jindal-steel-logo-dark.svg',
  title,
  duration,
  onPlay,
  className,
}: VideoPreviewCardProps) {
  const posterSrc = poster && poster.trim() !== '' ? poster : '/images/jindal-steel-logo-dark.svg';
  return (
    <div className={cn(styles.card, className)} onClick={onPlay}>
      <div className={styles.posterWrap}>
        <Image src={posterSrc} alt={title} fill className={styles.poster} />
        <div className={styles.playOverlay}>
          <div className={styles.playIcon}>▶</div>
        </div>
        <span className={styles.duration}>{duration}</span>
      </div>
      <div className={styles.footer}>
        <span className={styles.title}>{title}</span>
      </div>
    </div>
  );
}
