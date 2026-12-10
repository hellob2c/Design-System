import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './StepBulletList.module.css';

export interface StepBulletItem {
  stepNumber?: number;
  title?: string;
  label?: string;
  detail?: string;
}

export interface StepBulletListProps {
  steps: (string | StepBulletItem)[];
  className?: string;
}

export function StepBulletList({ steps = [], className }: StepBulletListProps) {
  return (
    <div className={cn(styles.container, className)}>
      {steps.map((s, idx) => {
        const stepNum = typeof s === 'string' ? idx + 1 : (s?.stepNumber ?? idx + 1);
        const title = typeof s === 'string' ? s : (s?.title || s?.label || `Step ${stepNum}`);
        const detail = typeof s === 'string' ? '' : (s?.detail ?? '');
        return (
          <div key={idx} className={styles.step}>
            <span className={styles.badge}>{stepNum}</span>
            <div className={styles.body}>
              <h5 className={styles.title}>{title}</h5>
              {detail && <p className={styles.detail}>{detail}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
