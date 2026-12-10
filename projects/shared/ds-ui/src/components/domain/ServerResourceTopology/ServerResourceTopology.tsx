'use client';

import React from 'react';
import styles from './ServerResourceTopology.module.css';

export interface ServerResourceTopologyProps {
  className?: string;
}

export function ServerResourceTopology({ className = '' }: ServerResourceTopologyProps) {
  const nodes = [
    { name: 'edge-iad-01', cpu: '28%', mem: '4.2/16GB', status: 'healthy' },
    { name: 'edge-fra-02', cpu: '74%', mem: '13.8/16GB', status: 'busy' },
    { name: 'edge-nrt-03', cpu: '19%', mem: '3.1/16GB', status: 'healthy' }
  ];

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.header}>
        <span className={styles.title}>Cluster Node Topology</span>
        <span className={styles.summary}>3 Active / 0 Degraded</span>
      </div>
      <div className={styles.grid}>
        {nodes.map((n) => (
          <div key={n.name} className={styles.nodeCard}>
            <div className={styles.nodeTop}>
              <span className={n.status === 'healthy' ? styles.dotGreen : styles.dotYellow} />
              <span className={styles.nName}>{n.name}</span>
            </div>
            <div className={styles.statLine}>
              <span>CPU: <strong>{n.cpu}</strong></span>
              <span>Mem: <strong>{n.mem}</strong></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
