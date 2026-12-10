'use client';

import React, { useState } from 'react';
import styles from './DynamicToastBounce.module.css';

export interface DynamicToastBounceProps {
  className?: string;
}

export function DynamicToastBounce({ className = '' }: DynamicToastBounceProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`${styles.pill} ${expanded ? styles.pillExpanded : ''} ${className}`}
      onClick={() => setExpanded(!expanded)}
    >
      <span className={styles.icon}>🔔</span>
      <span className={styles.text}>{expanded ? 'New message from Alex: "Ready to push?"' : '1 New Ping'}</span>
    </div>
  );
}
