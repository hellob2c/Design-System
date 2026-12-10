import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './TierPricingCard.module.css';

export interface TierPricingCardProps {
  tierName: string;
  price: string;
  features: string[];
  recommended?: boolean;
  onSelect?: () => void;
  className?: string;
}

export function TierPricingCard({
  tierName,
  price,
  features = [],
  recommended = false,
  onSelect,
  className,
}: TierPricingCardProps) {
  return (
    <div className={cn(styles.card, recommended && styles.recommended, className)}>
      {recommended && <span className={styles.pill}>Recommended</span>}
      <h4 className={styles.tier}>{tierName}</h4>
      <div className={styles.priceRow}>
        <span className={styles.price}>{price}</span>
      </div>
      <ul className={styles.features}>
        {features.map((f, i) => (
          <li key={i}>✓ {f}</li>
        ))}
      </ul>
      <button type="button" className={styles.btn} onClick={onSelect}>
        Choose {tierName}
      </button>
    </div>
  );
}
