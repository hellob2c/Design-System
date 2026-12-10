import React from 'react';
import styles from './GlassmorphismHeroCard.module.css';

export function GlassmorphismHeroCard() {
  return (
    <div className={styles.card}>
      <div className={styles.badge}>Next-Gen Architecture</div>
      <div className={styles.headline}>Hyper-accelerated full-stack workflows</div>
      <p className={styles.sub}>Zero configuration, sub-millisecond edge rendering, enterprise security baked in.</p>
    </div>
  );
}
