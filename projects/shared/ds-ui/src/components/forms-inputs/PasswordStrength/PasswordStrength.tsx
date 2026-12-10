import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './PasswordStrength.module.css';

export interface PasswordStrengthProps {
  score: number; // 0 to 3 (0=empty/weak, 1=weak, 2=medium, 3=strong)
  className?: string;
}

export function PasswordStrength({ score, className }: PasswordStrengthProps) {
  const getLevelText = () => {
    if (score === 3) return 'Strong password';
    if (score === 2) return 'Moderate security';
    if (score === 1) return 'Weak password';
    return 'Enter a password';
  };

  const getColorClass = (barIndex: number) => {
    if (score < barIndex) return '';
    if (score === 1) return styles.weak;
    if (score === 2) return styles.medium;
    return styles.strong;
  };

  return (
    <div className={cn(styles.meter, className)}>
      <div className={styles.bars}>
        <div className={cn(styles.bar, getColorClass(1))} />
        <div className={cn(styles.bar, getColorClass(2))} />
        <div className={cn(styles.bar, getColorClass(3))} />
      </div>
      <span className={styles.label}>{getLevelText()}</span>
    </div>
  );
}
