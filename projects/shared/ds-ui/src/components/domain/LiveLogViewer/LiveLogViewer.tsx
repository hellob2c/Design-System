'use client';
import React from 'react';
import styles from './LiveLogViewer.module.css';

export interface LiveLogViewerProps {
  logs?: string[];
}

export const LiveLogViewer: React.FC<LiveLogViewerProps> = ({
  logs = [
    '[15:40:12] INF Stand #2 speed set to 78 m/min',
    '[15:40:15] WRN Water cooling pressure nominal drop -0.2 bar',
    '[15:40:18] INF Automatic gate pass generated #GP-8841',
    '[15:40:22] SUC Coil #8841 weight verified: 28.4 MT'
  ]
}) => {
  return (
    <div className={styles.console}>
      <div className={styles.bar}>
        <span className={styles.dot} />
        <span className={styles.title}>LIVE TELEMETRY STREAM</span>
      </div>
      <div className={styles.logBody}>
        {logs.map((l, i) => (
          <div key={i} className={styles.logLine}>{l}</div>
        ))}
      </div>
    </div>
  );
};
