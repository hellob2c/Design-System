import React from 'react';
import styles from './NumberPillStep.module.css';

export interface NumberPillStepProps {
  steps?: (string | { number?: number; label?: string; title?: string })[];
  currentStep?: number;
}

export const NumberPillStep: React.FC<NumberPillStepProps> = ({
  steps = ['Account Info', 'Billing Plan', 'Verification', 'Review'],
  currentStep = 2
}) => {
  return (
    <div className={styles.stepContainer}>
      {steps.map((st, i) => {
        const stepNum = typeof st === 'object' && st !== null ? (st.number ?? i + 1) : i + 1;
        const label = typeof st === 'object' && st !== null ? (st.label || st.title || `Step ${stepNum}`) : st;
        const isDone = stepNum < currentStep;
        const isActive = stepNum === currentStep;
        const cls = [styles.stepPill, isActive && styles.active, isDone && styles.done].filter(Boolean).join(' ');
        return (
          <div key={`nps-${i}`} className={cls}>
            <span className={styles.number}>{isDone ? '✓' : stepNum}</span>
            <span className={styles.label}>{label}</span>
          </div>
        );
      })}
    </div>
  );
};
