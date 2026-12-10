import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './DispatchNotificationCard.module.css';

export interface DispatchNotificationCardProps {
  trailerNumber: string;
  material: string;
  weight: string;
  status: string;
  className?: string;
}

export function DispatchNotificationCard({
  trailerNumber,
  material,
  weight,
  status,
  className,
}: DispatchNotificationCardProps) {
  return (
    <div className={cn(styles.card, className)}>
      <div className={styles.row}>
        <strong className={styles.trailer}>🚛 {trailerNumber}</strong>
        <span className={styles.status}>{status}</span>
      </div>
      <div className={styles.sub}>
        <span>{material}</span>
        <span className={styles.wt}>{weight}</span>
      </div>
    </div>
  );
}
