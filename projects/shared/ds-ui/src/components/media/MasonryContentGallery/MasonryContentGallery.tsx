import React from 'react';
import styles from './MasonryContentGallery.module.css';

export function MasonryContentGallery() {
  return (
    <div className={styles.grid}>
      <div className={styles.col}>
        <div className={styles.card} style={{ height: '50px' }}>Widget A</div>
        <div className={styles.card} style={{ height: '70px' }}>Widget C (Tall)</div>
      </div>
      <div className={styles.col}>
        <div className={styles.card} style={{ height: '80px' }}>Widget B (Tall)</div>
        <div className={styles.card} style={{ height: '40px' }}>Widget D</div>
      </div>
    </div>
  );
}
