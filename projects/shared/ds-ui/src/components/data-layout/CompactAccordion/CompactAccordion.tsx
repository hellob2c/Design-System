'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './CompactAccordion.module.css';

export interface CompactAccordionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function CompactAccordion({ title, children, className }: CompactAccordionProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className={cn(styles.wrapper, className)}>
      <button type="button" className={styles.header} onClick={() => setOpen(!open)}>
        <span>{title}</span>
        <span className={cn(styles.arrow, open && styles.open)}>▾</span>
      </button>
      {open && <div className={styles.body}>{children}</div>}
    </div>
  );
}
