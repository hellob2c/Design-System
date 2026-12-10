import React from 'react';
import styles from './SocialProofLivePopup.module.css';

export function SocialProofLivePopup() {
  return (
    <div className={styles.popup}>
      <span className={styles.avatar}>🚀</span>
      <div className={styles.text}>
        <div className={styles.title}>Sophia from London, UK</div>
        <div className={styles.sub}>Just upgraded to Pro Annual Plan (2m ago)</div>
      </div>
    </div>
  );
}
