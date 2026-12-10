'use client';

import React from 'react';
import styles from './MeteorCard.module.css';

export interface MeteorCardProps {
  className?: string;
}

export function MeteorCard({ className = '' }: MeteorCardProps) {
  const meteors = [0, 1, 2, 3];

  return (
    <div className={`${styles.card} ${className}`}>
      {meteors.map((i) => (
        <span
          key={i}
          className={styles.meteor}
          style={{
            top: `${i * 20}%`,
            left: `${i * 25}%`,
            animationDelay: `${i * 0.8}s`
          }}
        />
      ))}
      <div className={styles.content}>
        <span className={styles.spark}>🌠</span>
        <h4 className={styles.title}>Meteor Streaks</h4>
        <p className={styles.text}>Particle tails sweeping through the cosmic dark backdrop.</p>
      </div>
    </div>
  );
}
