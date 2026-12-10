import React from 'react';
import styles from './FileDownloadSpeedGauge.module.css';

export interface FileDownloadSpeedGaugeProps {
  speedMb?: number;
  fileName?: string;
  progressPct?: number;
}

export function FileDownloadSpeedGauge({
  speedMb = 48.2,
  fileName = 'dataset_tensor_weights_v2.bin',
  progressPct = 68
}: FileDownloadSpeedGaugeProps) {
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.fileName}>⬇ {fileName}</span>
        <span className={styles.speed}>{speedMb} MB/s</span>
      </div>
      <div className={styles.track}>
        <div className={styles.fill} style={{ width: `${progressPct}%` }} />
      </div>
      <div className={styles.footer}>
        <span>{progressPct}% completed</span>
        <span>ETA: ~14s remaining</span>
      </div>
    </div>
  );
}
