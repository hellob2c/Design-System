import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './VerticalSteps.module.css';

export interface VerticalStepItem {
  title: string;
  description?: string;
}

export interface VerticalStepsProps {
  steps: VerticalStepItem[];
  currentStep: number;
  className?: string;
}

export function VerticalSteps({ steps = [], currentStep, className }: VerticalStepsProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      {steps.map((st, i) => {
        const isDone = i < currentStep;
        const isCurrent = i === currentStep;
        return (
          <div key={i} className={styles.step}>
            <div className={styles.indicatorCol}>
              <div className={cn(styles.dot, isDone && styles.done, isCurrent && styles.current)}>
                {isDone ? '✓' : i + 1}
              </div>
              {i < steps.length - 1 && <div className={cn(styles.line, isDone && styles.lineDone)} />}
            </div>
            <div className={styles.content}>
              <strong className={styles.title}>{st.title}</strong>
              {st.description && <p className={styles.desc}>{st.description}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
