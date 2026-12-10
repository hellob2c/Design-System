import React from 'react';
import styles from './MetricKpiTile.module.css';

export interface MetricKpiTileProps {
  label?: string;
  value?: string;
  trend?: string;
  isPositive?: boolean;
  subtext?: string;
}

export const MetricKpiTile: React.FC<MetricKpiTileProps> = ({
  label = 'Net Revenue',
  value = '$84,230',
  trend = '+14.2%',
  isPositive = true,
  subtext = 'vs. last month'
}) => {
  return (
    <div className={styles.tile}>
      <span className={styles.label}>{label}</span>
      <div className={styles.valueRow}>
        <span className={styles.value}>{value}</span>
        <span className={[styles.trend, isPositive ? styles.up : styles.down].join(' ')}>
          {isPositive ? '↑' : '↓'} {trend}
        </span>
      </div>
      {subtext && <span className={styles.subtext}>{subtext}</span>}
    </div>
  );
};
