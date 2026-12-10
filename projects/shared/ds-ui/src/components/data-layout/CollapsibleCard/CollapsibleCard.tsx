'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './CollapsibleCard.module.css';

export interface CollapsibleCardProps {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function CollapsibleCard({ title, defaultOpen = true, children, className }: CollapsibleCardProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={cn(styles.card, className)}>
      <button
        type="button"
        className={styles.header}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        <span className={styles.title}>{title}</span>
        <span className={cn(styles.arrow, open && styles.arrowOpen)}>▾</span>
      </button>
      {open && <div className={styles.body}>{children}</div>}
    </div>
  );
}
