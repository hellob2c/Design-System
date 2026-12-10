'use client';
import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './RadioCard.module.css';

export interface RadioCardProps {
  name: string;
  value: string;
  title: string;
  price?: string;
  selected: boolean;
  onSelect: (value: string) => void;
  className?: string;
}

export function RadioCard({ name, value, title, price, selected, onSelect, className }: RadioCardProps) {
  return (
    <div
      className={cn(styles.card, selected && styles.selected, className)}
      onClick={() => onSelect(value)}
      role="radio"
      aria-checked={selected}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={selected}
        onChange={() => onSelect(value)}
        className={styles.radio}
      />
      <div className={styles.info}>
        <span className={styles.title}>{title}</span>
        {price && <span className={styles.price}>{price}</span>}
      </div>
    </div>
  );
}
