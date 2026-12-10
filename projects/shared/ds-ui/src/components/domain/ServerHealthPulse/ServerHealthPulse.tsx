import React from 'react';
import styles from './ServerHealthPulse.module.css';

export interface ServerHealthPulseProps {
  region?: string;
  pingMs?: number;
}

export function ServerHealthPulse({ region = 'Frankfurt (eu-central-1)', pingMs = 18 }: ServerHealthPulseProps) {
  return (
    <div className={styles.box}>
      <div className={styles.pulseContainer}>
        <span className={styles.ping} />
        <span className={styles.dot} />
      </div>
      <div className={styles.text}>
        <span className={styles.region}>{region}</span>
        <span className={styles.latency}>{pingMs}ms edge ping</span>
      </div>
    </div>
  );
}
