import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './VideoPlayerSimple.module.css';

export interface VideoPlayerSimpleProps {
  src: string;
  poster?: string;
  className?: string;
}

export function VideoPlayerSimple({ src, poster, className }: VideoPlayerSimpleProps) {
  return (
    <div className={cn(styles.wrap, className)}>
      <video
        src={src}
        poster={poster}
        controls
        preload="metadata"
        className={styles.video}
      />
    </div>
  );
}
