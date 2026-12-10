'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './SpeedDial.module.css';

export interface SpeedDialAction {
  id?: string;
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
}

export interface SpeedDialProps {
  actions: SpeedDialAction[];
  className?: string;
}

export function SpeedDial({ actions = [], className }: SpeedDialProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn(styles.container, className)}>
      <div className={cn(styles.actionsList, open && styles.actionsOpen)}>
        {actions.map((act, idx) => (
          <button
            key={act.id || `act-${idx}`}
            type="button"
            className={styles.actionBtn}
            onClick={() => {
              act.onClick?.();
              setOpen(false);
            }}
            title={act.label}
          >
            <span className={styles.actionLabel}>{act.label}</span>
            {act.icon && <span className={styles.actionIcon}>{act.icon}</span>}
          </button>
        ))}
      </div>
      <button
        type="button"
        className={cn(styles.triggerBtn, open && styles.triggerActive)}
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle actions menu"
      >
        <svg
          className={styles.triggerIcon}
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
    </div>
  );
}
