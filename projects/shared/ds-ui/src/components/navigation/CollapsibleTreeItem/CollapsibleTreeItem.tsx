'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './CollapsibleTreeItem.module.css';

export interface CollapsibleTreeItemProps {
  label: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
  className?: string;
}

export function CollapsibleTreeItem({ label, children, defaultExpanded = false, className }: CollapsibleTreeItemProps) {
  const [open, setOpen] = useState(defaultExpanded);
  return (
    <div className={cn(styles.tree, className)}>
      <button type="button" className={styles.toggle} onClick={() => setOpen(!open)}>
        <span className={cn(styles.icon, open && styles.open)}>▸</span>
        <span className={styles.label}>{label}</span>
      </button>
      {open && <div className={styles.content}>{children}</div>}
    </div>
  );
}
