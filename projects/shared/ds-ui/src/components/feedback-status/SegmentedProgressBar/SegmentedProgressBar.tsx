import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SegmentedProgressBar.module.css';

export interface SegmentedProgressBarProps {
  totalSteps?: number;
  currentStep?: number;
  className?: string;
}

export function SegmentedProgressBar({ totalSteps = 4, currentStep = 2, className }: SegmentedProgressBarProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      {Array.from({ length: totalSteps }).map((_, i) => (
        <div key={i} className={cn(styles.segment, i < currentStep && styles.active)} />
      ))}
    </div>
  );
}
