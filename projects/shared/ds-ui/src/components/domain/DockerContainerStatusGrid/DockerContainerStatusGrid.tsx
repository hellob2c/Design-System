'use client';

import React from 'react';
import styles from './DockerContainerStatusGrid.module.css';

export interface DockerContainerStatusGridProps {
  className?: string;
}

export function DockerContainerStatusGrid({ className = '' }: DockerContainerStatusGridProps) {
  const containers = [
    { name: 'app-web-svc', port: '3000:3000', restarts: 0, healthy: true },
    { name: 'redis-cache', port: '6379:6379', restarts: 0, healthy: true },
    { name: 'worker-queue', port: '—', restarts: 2, healthy: false }
  ];

  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>Docker Containers</span>
        <span className={styles.status}>Compose v2</span>
      </div>
      <div className={styles.grid}>
        {containers.map((c) => (
          <div key={c.name} className={styles.card}>
            <div className={styles.cTop}>
              <span className={c.healthy ? styles.dotOk : styles.dotFail} />
              <span className={styles.cName}>{c.name}</span>
            </div>
            <div className={styles.cMeta}>
              <span>Port: {c.port}</span>
              <span>Restarts: {c.restarts}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
