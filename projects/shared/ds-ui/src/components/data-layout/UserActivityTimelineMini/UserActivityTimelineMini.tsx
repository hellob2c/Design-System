import React from 'react';
import styles from './UserActivityTimelineMini.module.css';

export function UserActivityTimelineMini() {
  const events = [
    { user: 'Maya', action: 'merged pull request #402', time: '10m ago' },
    { user: 'Vikram', action: 'created issue #403', time: '35m ago' }
  ];

  return (
    <div className={styles.timeline}>
      {events.map((e, i) => (
        <div key={i} className={styles.item}>
          <div className={styles.bullet} />
          <div className={styles.content}>
            <span className={styles.user}>{e.user}</span> {e.action}
            <span className={styles.time}> • {e.time}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
