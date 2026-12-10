import React, { type ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './StatCard.module.css';

export interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  caption?: string;
  icon?: ReactNode;
  className?: string;
}

export function StatCard({
  title,
  value,
  change,
  isPositive = true,
  caption,
  icon,
  className,
}: StatCardProps) {
  return (
    <div className={cn(styles.statCard, className)}>
      <div className={styles.topRow}>
        <span className={styles.title}>{title}</span>
        {icon && <div className={styles.iconWrapper}>{icon}</div>}
      </div>
      <span className={styles.value}>{value}</span>
      {(change || caption) && (
        <div className={styles.bottomRow}>
          {change && (
            <span className={isPositive ? styles.trendUp : styles.trendDown}>
              {change}
            </span>
          )}
          {caption && <span className={styles.caption}>{caption}</span>}
        </div>
      )}
    </div>
  );
}

