import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SwatchCard.module.css';

export interface SwatchCardProps {
  label?: string;
  name: string;
  hex: string;
  onClick?: () => void;
  className?: string;
}

export function SwatchCard({
  label,
  name,
  hex,
  onClick,
  className,
}: SwatchCardProps) {
  return (
    <div className={cn(styles.container, className)}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.box} onClick={onClick}>
        <div className={styles.circle} style={{ backgroundColor: hex }} />
        <div className={styles.details}>
          <span className={styles.name}>{name}</span>
          <span className={styles.hex}>{hex.toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
}

