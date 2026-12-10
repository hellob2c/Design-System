import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './InlineStepList.module.css';

export interface InlineStepItem {
  label: string;
  status?: string;
}

export interface InlineStepListProps {
  steps: (string | InlineStepItem)[];
  currentStep?: number;
  className?: string;
}

export function InlineStepList({ steps = [], currentStep = 2, className }: InlineStepListProps) {
  return (
    <ol className={cn(styles.list, className)}>
      {steps.map((s, i) => {
        const stepLabel = typeof s === 'string' ? s : (s?.label ?? '');
        return (
          <li key={i} className={cn(styles.item, i <= currentStep && styles.active)}>
            <span className={styles.num}>{i + 1}</span>
            <span className={styles.name}>{stepLabel}</span>
          </li>
        );
      })}
    </ol>
  );
}
