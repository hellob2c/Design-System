import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './BulletGraph.module.css';

export interface BulletGraphProps {
  title: string;
  current: number;
  target: number;
  max?: number;
  unit?: string;
  className?: string;
}

export function BulletGraph({ title, current, target, max = 100, unit = '%', className }: BulletGraphProps) {
  const currentPct = Math.min((current / max) * 100, 100);
  const targetPct = Math.min((target / max) * 100, 100);

  return (
    <div className={cn(styles.wrapper, className)}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        <span className={styles.vals}>{current} / {target} {unit}</span>
      </div>
      <div className={styles.track}>
        <div className={styles.range1} />
        <div className={styles.range2} />
        <div className={styles.bar} style={{ width: `${currentPct}%` }} />
        <div className={styles.targetMark} style={{ left: `${targetPct}%` }} />
      </div>
    </div>
  );
}
