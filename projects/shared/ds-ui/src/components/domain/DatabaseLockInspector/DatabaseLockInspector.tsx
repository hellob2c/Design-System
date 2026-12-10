'use client';

import React, { useState } from 'react';
import styles from './DatabaseLockInspector.module.css';

export interface DatabaseLockInspectorProps {
  className?: string;
}

export function DatabaseLockInspector({ className = '' }: DatabaseLockInspectorProps) {
  const [locks, setLocks] = useState([
    { pid: 4892, table: 'orders_partition_2026', mode: 'ExclusiveLock', duration: '4.8s' },
    { pid: 5120, table: 'user_credentials', mode: 'RowShareLock', duration: '1.2s' }
  ]);

  const killPid = (pid: number) => {
    setLocks(prev => prev.filter(l => l.pid !== pid));
  };

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>Active Database Locks</span>
        <span className={styles.cnt}>{locks.length} Contended Locks</span>
      </div>
      <div className={styles.list}>
        {locks.map((l) => (
          <div key={l.pid} className={styles.row}>
            <div>
              <span className={styles.pid}>PID {l.pid}:</span>
              <span className={styles.table}>{l.table}</span>
              <span className={styles.mode}>({l.mode})</span>
            </div>
            <div className={styles.act}>
              <span className={styles.duration}>{l.duration}</span>
              <button type="button" className={styles.killBtn} onClick={() => killPid(l.pid)}>Kill</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
