import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './ActionCard.module.css';

export interface ActionCardProps {
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
  className?: string;
}

export function ActionCard({ title, description, actionLabel, onAction, className }: ActionCardProps) {
  return (
    <div className={cn(styles.card, className)}>
      <div className={styles.info}>
        <h4 className={styles.title}>{title}</h4>
        <p className={styles.desc}>{description}</p>
      </div>
      <button type="button" className={styles.btn} onClick={onAction}>{actionLabel}</button>
    </div>
  );
}
