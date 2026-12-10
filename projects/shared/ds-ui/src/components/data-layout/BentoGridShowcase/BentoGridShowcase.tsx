import React from 'react';
import styles from './BentoGridShowcase.module.css';

export function BentoGridShowcase() {
  return (
    <div className={styles.bento}>
      <div className={styles.cardA}>
        <span className={styles.title}>High Throughput</span>
        <span className={styles.metric}>99.999%</span>
      </div>
      <div className={styles.cardB}>
        <span className={styles.title}>Global Latency</span>
        <span className={styles.metric}>&lt; 15ms</span>
      </div>
    </div>
  );
}
