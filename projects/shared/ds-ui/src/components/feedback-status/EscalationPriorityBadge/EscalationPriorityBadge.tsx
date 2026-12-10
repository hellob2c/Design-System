'use client';

import React from 'react';
import styles from './EscalationPriorityBadge.module.css';

export type EscalationLevel = 'P3 - Low' | 'P2 - Medium' | 'P1 - High' | 'P0 - Critical Emergency';

export interface EscalationPriorityBadgeProps {
  level?: EscalationLevel;
  className?: string;
}

export function EscalationPriorityBadge({
  level = 'P1 - High',
  className = '',
}: EscalationPriorityBadgeProps) {
  const getStyleClass = () => {
    switch (level) {
      case 'P0 - Critical Emergency': return styles.critical;
      case 'P1 - High': return styles.high;
      case 'P2 - Medium': return styles.medium;
      default: return styles.low;
    }
  };

  return (
    <div className={`${styles.badge} ${getStyleClass()} ${className}`}>
      <span className={styles.dot} />
      <span className={styles.label}>{level}</span>
    </div>
  );
}
