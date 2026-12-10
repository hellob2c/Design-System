import React from 'react';
import styles from './CompactMetricPill.module.css';

export interface CompactMetricPillProps {
  label?: string;
  value?: string;
  change?: string;
  isPositive?: boolean;
}

export const CompactMetricPill: React.FC<CompactMetricPillProps> = ({
  label = 'CPU',
  value = '24.8%',
  change = '-3.2%',
  isPositive = true
}) => {
  return (
    <div className={styles.pill}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
      <span className={[styles.change, isPositive ? styles.positive : styles.negative].join(' ')}>
        {change}
      </span>
    </div>
  );
};
