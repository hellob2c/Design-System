import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './KpiRing.module.css';

export interface KpiRingProps {
  score: number;
  total?: number;
  label?: string;
  className?: string;
}

export function KpiRing({ score, total = 100, label = 'Quality Score', className }: KpiRingProps) {
  const pct = Math.round((score / total) * 100);
  return (
    <div className={cn(styles.card, className)}>
      <div className={styles.circle}>
        <span className={styles.score}>{score}</span>
        <span className={styles.tot}>/{total}</span>
      </div>
      <div className={styles.info}>
        <strong className={styles.label}>{label}</strong>
        <span className={styles.sub}>{pct}% Metallurgical Compliance</span>
      </div>
    </div>
  );
}
