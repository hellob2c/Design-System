import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SkeletonAvatar.module.css';

export interface SkeletonAvatarProps {
  size?: number;
  className?: string;
}

export function SkeletonAvatar({ size = 40, className }: SkeletonAvatarProps) {
  return (
    <div
      className={cn(styles.avatar, className)}
      style={{ width: size, height: size }}
    />
  );
}
