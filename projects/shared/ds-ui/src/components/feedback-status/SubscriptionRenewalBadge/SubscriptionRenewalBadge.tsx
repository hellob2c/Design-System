'use client';

import React from 'react';
import styles from './SubscriptionRenewalBadge.module.css';

export interface SubscriptionRenewalBadgeProps {
  className?: string;
}

export function SubscriptionRenewalBadge({ className = '' }: SubscriptionRenewalBadgeProps) {
  return (
    <div className={`${styles.badge} ${className}`}>
      <div className={styles.left}>
        <span className={styles.plan}>Pro Plan (Annual)</span>
        <span className={styles.date}>Renews on Nov 28, 2026</span>
      </div>
      <button type="button" className={styles.btn}>Manage</button>
    </div>
  );
}
