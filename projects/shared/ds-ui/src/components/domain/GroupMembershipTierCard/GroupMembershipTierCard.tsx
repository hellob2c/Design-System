'use client';

import React, { useState } from 'react';
import styles from './GroupMembershipTierCard.module.css';

export interface GroupMembershipTierCardProps {
  tierName?: string;
  price?: string;
  billingPeriod?: string;
  perks?: string[];
  isPopular?: boolean;
  onSubscribe?: () => void;
  className?: string;
}

export function GroupMembershipTierCard({
  tierName = 'Supporter VIP',
  price = '$9.99',
  billingPeriod = '/ month',
  perks = [
    'Exclusive private stage & voice lounge',
    'Custom animated chat flair & name color',
    'Direct messaging with group creators',
    'Early access to weekly webinars & recordings',
  ],
  isPopular = true,
  onSubscribe,
  className = '',
}: GroupMembershipTierCardProps) {
  const [subscribed, setSubscribed] = useState(false);

  const handleJoin = () => {
    setSubscribed(true);
    onSubscribe?.();
  };

  return (
    <div className={`${styles.card} ${isPopular ? styles.popularCard : ''} ${className}`}>
      {isPopular && <div className={styles.popularBadge}>MOST POPULAR</div>}
      <h3 className={styles.tierName}>{tierName}</h3>
      <div className={styles.priceRow}>
        <span className={styles.price}>{price}</span>
        <span className={styles.period}>{billingPeriod}</span>
      </div>

      <ul className={styles.perkList}>
        {perks.map((p, idx) => (
          <li key={idx} className={styles.perkItem}>
            <span className={styles.check}>✓</span>
            <span>{p}</span>
          </li>
        ))}
      </ul>

      <button
        className={`${styles.joinBtn} ${subscribed ? styles.joinedBtn : ''}`}
        onClick={handleJoin}
        disabled={subscribed}
      >
        {subscribed ? '✓ Subscribed' : 'Join Tier'}
      </button>
    </div>
  );
}
