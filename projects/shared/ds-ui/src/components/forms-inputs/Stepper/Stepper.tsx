'use client';

import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './Stepper.module.css';

export interface StepItem {
  id: string;
  label: string;
}

export interface StepperProps {
  steps: StepItem[];
  activeStep: number; // 0-based
  onStepClick?: (index: number) => void;
  className?: string;
}

export function Stepper({ steps = [], activeStep, onStepClick, className }: StepperProps) {
  return (
    <div className={cn(styles.container, className)}>
      <div className={styles.line} />
      {steps.map((step, idx) => {
        const isCompleted = idx < activeStep;
        const isActive = idx === activeStep;

        return (
          <div
            key={step.id}
            className={styles.step}
            onClick={() => onStepClick?.(idx)}
          >
            <div
              className={cn(
                styles.circle,
                isCompleted && styles.circleCompleted,
                isActive && styles.circleActive
              )}
            >
              {isCompleted ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                idx + 1
              )}
            </div>
            <span className={cn(styles.label, (isActive || isCompleted) && styles.labelActive)}>
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

