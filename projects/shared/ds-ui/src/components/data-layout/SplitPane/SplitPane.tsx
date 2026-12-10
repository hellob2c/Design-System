import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SplitPane.module.css';

export interface SplitPaneProps {
  left: React.ReactNode;
  right: React.ReactNode;
  ratio?: string;
  className?: string;
}

export function SplitPane({ left, right, ratio = '1fr 1fr', className }: SplitPaneProps) {
  return (
    <div className={cn(styles.grid, className)} style={{ gridTemplateColumns: ratio }}>
      <div className={styles.pane}>{left}</div>
      <div className={styles.pane}>{right}</div>
    </div>
  );
}
