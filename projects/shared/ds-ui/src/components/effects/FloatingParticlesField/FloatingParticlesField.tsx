'use client';

import React from 'react';
import styles from './FloatingParticlesField.module.css';

export interface FloatingParticlesFieldProps {
  className?: string;
}

export function FloatingParticlesField({ className = '' }: FloatingParticlesFieldProps) {
  const particles = [0, 1, 2, 3, 4];

  return (
    <div className={`${styles.field} ${className}`}>
      {particles.map((i) => (
        <span
          key={i}
          className={styles.particle}
          style={{
            left: `${i * 20 + 10}%`,
            animationDelay: `${i * 0.7}s`
          }}
        />
      ))}
      <span className={styles.label}>Zero-G Particle Chamber</span>
    </div>
  );
}
