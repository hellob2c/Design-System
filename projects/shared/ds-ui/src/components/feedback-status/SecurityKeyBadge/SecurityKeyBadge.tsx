import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SecurityKeyBadge.module.css';

export interface SecurityKeyBadgeProps {
  keyId: string;
  fingerprint?: string;
  className?: string;
}

export function SecurityKeyBadge({ keyId, fingerprint = 'SHA256:4b...89', className }: SecurityKeyBadgeProps) {
  return (
    <div className={cn(styles.badge, className)}>
      <span className={styles.icon}>🔒</span>
      <span className={styles.id}>{keyId}</span>
      <span className={styles.fp}>{fingerprint}</span>
    </div>
  );
}
