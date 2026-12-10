import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './MetricCard.module.css';

export interface MetricCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  subtext?: string;
  icon?: React.ReactNode;
  className?: string;
}

export function MetricCard({
  title,
  value,
  change,
  isPositive = true,
  subtext,
  icon,
  className,
}: MetricCardProps) {
  return (
    <div className={cn(styles.card, className)}>
      <div className={styles.topRow}>
        <span className={styles.title}>{title}</span>
        {icon && <span className={styles.icon}>{icon}</span>}
      </div>
      <div className={styles.valueRow}>
        <span className={styles.value}>{value}</span>
        {change && (
          <span className={cn(styles.change, isPositive ? styles.pos : styles.neg)}>
            {isPositive ? '↑' : '↓'} {change}
          </span>
        )}
      </div>
      {subtext && <span className={styles.subtext}>{subtext}</span>}
    </div>
  );
}
