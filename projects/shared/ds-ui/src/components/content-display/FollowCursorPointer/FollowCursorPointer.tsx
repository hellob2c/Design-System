'use client';

import React, { useState } from 'react';
import styles from './FollowCursorPointer.module.css';

export interface FollowCursorPointerProps {
  className?: string;
}

export function FollowCursorPointer({ className = '' }: FollowCursorPointerProps) {
  const [pos, setPos] = useState({ x: 50, y: 30 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <div className={`${styles.box} ${className}`} onMouseMove={handleMove}>
      <div className={styles.orb} style={{ left: pos.x, top: pos.y }} />
      <span className={styles.text}>Hover to Guide Cursor Orb</span>
    </div>
  );
}
