'use client';
import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './CheckboxCard.module.css';

export interface CheckboxCardProps {
  title: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  badge?: string;
  className?: string;
}

export function CheckboxCard({ title, description, checked, onChange, badge, className }: CheckboxCardProps) {
  return (
    <label className={cn(styles.card, checked && styles.checked, className)}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className={styles.checkbox}
      />
      <div className={styles.body}>
        <div className={styles.titleRow}>
          <span className={styles.title}>{title}</span>
          {badge && <span className={styles.badge}>{badge}</span>}
        </div>
        {description && <p className={styles.desc}>{description}</p>}
      </div>
    </label>
  );
}
