'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './FollowButton.module.css';

export interface FollowButtonProps {
  onToggle?: (following: boolean) => void;
  className?: string;
}

export function FollowButton({ onToggle, className }: FollowButtonProps) {
  const [following, setFollowing] = useState(false);
  return (
    <button
      type="button"
      className={cn(styles.btn, following && styles.following, className)}
      onClick={() => {
        const next = !following;
        setFollowing(next);
        onToggle?.(next);
      }}
    >
      {following ? '✓ Subscribed' : '+ Subscribe Updates'}
    </button>
  );
}
