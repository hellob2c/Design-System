'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './BillingToggle.module.css';

export interface BillingToggleProps {
  onToggle?: (isYearly: boolean) => void;
  className?: string;
}

export function BillingToggle({ onToggle, className }: BillingToggleProps) {
  const [yearly, setYearly] = useState(false);
  const handleToggle = () => {
    const next = !yearly;
    setYearly(next);
    onToggle?.(next);
  };
  return (
    <div className={cn(styles.wrapper, className)}>
      <span className={cn(styles.label, !yearly && styles.active)}>Spot Rate</span>
      <button type="button" className={styles.switch} onClick={handleToggle} aria-label="Toggle annual contract">
        <span className={cn(styles.thumb, yearly && styles.thumbYearly)} />
      </button>
      <span className={cn(styles.label, yearly && styles.active)}>
        Annual Contract <span className={styles.discount}>Save 8%</span>
      </span>
    </div>
  );
}
