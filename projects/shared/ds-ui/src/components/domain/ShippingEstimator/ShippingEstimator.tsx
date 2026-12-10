import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './ShippingEstimator.module.css';

export interface ShippingEstimatorProps {
  origin?: string;
  destination?: string;
  rate?: string;
  eta?: string;
  className?: string;
}

export function ShippingEstimator({
  origin = 'Angul Mill, Odisha',
  destination = 'NCR Delhi Stockyard',
  rate = '₹2,100 / MT',
  eta = '24-36 Hours',
  className,
}: ShippingEstimatorProps) {
  return (
    <div className={cn(styles.box, className)}>
      <div className={styles.row}>
        <span className={styles.lbl}>Freight Route</span>
        <span className={styles.route}>{origin} → {destination}</span>
      </div>
      <div className={styles.row}>
        <span className={styles.lbl}>Estimated Freight Rate</span>
        <span className={styles.rate}>{rate}</span>
      </div>
      <div className={styles.row}>
        <span className={styles.lbl}>Transit ETA</span>
        <span className={styles.eta}>{eta}</span>
      </div>
    </div>
  );
}
