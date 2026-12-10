'use client';
import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './LabeledSwitch.module.css';

export interface LabeledSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  className?: string;
}

export function LabeledSwitch({ checked, onChange, label, description, className }: LabeledSwitchProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      <div className={styles.textWrap}>
        <span className={styles.label}>{label}</span>
        {description && <span className={styles.desc}>{description}</span>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        className={cn(styles.switch, checked && styles.checked)}
        onClick={() => onChange(!checked)}
      >
        <span className={styles.thumb} />
      </button>
    </div>
  );
}
