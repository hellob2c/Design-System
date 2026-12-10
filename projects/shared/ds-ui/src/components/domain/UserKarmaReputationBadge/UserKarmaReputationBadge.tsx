import React from 'react';
import styles from './UserKarmaReputationBadge.module.css';

export function UserKarmaReputationBadge() {
  return (
    <div className={styles.badge}>
      <span className={styles.tier}>PRO</span>
      <span className={styles.score}>⭐ 4,920 Karma</span>
      <span className={styles.rank}>Top 1% Contributor</span>
    </div>
  );
}
