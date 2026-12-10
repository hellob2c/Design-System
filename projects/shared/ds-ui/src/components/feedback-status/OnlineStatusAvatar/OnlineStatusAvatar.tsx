import React from 'react';
import Image from 'next/image';
import { cn } from '../../../utils/cn';
import styles from './OnlineStatusAvatar.module.css';

export interface OnlineStatusAvatarProps {
  src?: string;
  initials: string;
  isOnline?: boolean;
  size?: number;
  className?: string;
}

export function OnlineStatusAvatar({ src, initials, isOnline = true, size = 36, className }: OnlineStatusAvatarProps) {
  return (
    <div className={cn(styles.wrapper, className)} style={{ width: size, height: size }}>
      {src ? (
        <Image src={src} alt={initials} fill className={styles.img} sizes="${size}px" />
      ) : (
        <div className={styles.fallback}>{initials}</div>
      )}
      <span className={cn(styles.badge, isOnline ? styles.online : styles.offline)} />
    </div>
  );
}
