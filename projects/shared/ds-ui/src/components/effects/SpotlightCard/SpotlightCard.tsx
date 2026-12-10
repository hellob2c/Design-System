'use client';

import React, { useState } from 'react';
import styles from './SpotlightCard.module.css';

export interface SpotlightCardProps {
  title?: string;
  desc?: string;
  className?: string;
}

export function SpotlightCard({
  title = 'Realtime Cloud Intelligence',
  desc = 'Autonomous cluster health monitoring with sub-millisecond edge latency.',
  className = ''
}: SpotlightCardProps) {
  const [pos, setPos] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1
    });
  };

  const handleMouseLeave = () => {
    setPos(p => ({ ...p, opacity: 0 }));
  };

  return (
    <div
      className={`${styles.card} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={styles.spotlight}
        style={{
          background: `radial-gradient(circle 120px at ${pos.x}px ${pos.y}px, rgba(56, 189, 248, 0.25), transparent 80%)`,
          opacity: pos.opacity
        }}
      />
      <div className={styles.content}>
        <div className={styles.icon}>⚡</div>
        <h4 className={styles.title}>{title}</h4>
        <p className={styles.desc}>{desc}</p>
      </div>
    </div>
  );
}
