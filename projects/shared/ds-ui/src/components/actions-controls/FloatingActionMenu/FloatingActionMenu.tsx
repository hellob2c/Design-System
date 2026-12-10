'use client';
import React, { useState } from 'react';
import styles from './FloatingActionMenu.module.css';

export interface FabAction {
  id: string;
  label: string;
  icon: string;
}

export interface FloatingActionMenuProps {
  actions?: FabAction[];
}

export const FloatingActionMenu: React.FC<FloatingActionMenuProps> = ({
  actions = [
    { id: '1', label: 'Create Order', icon: '📝' },
    { id: '2', label: 'Scan Barcode', icon: '📷' },
    { id: '3', label: 'Export Telemetry', icon: '📊' }
  ]
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.container}>
      {open && (
        <div className={styles.actionList}>
          {actions.map((act, idx) => (
            <button key={`fab-${act.id || idx}`} type="button" className={styles.actionBtn}>
              <span className={styles.actionLabel}>{act.label}</span>
              <span className={styles.actionIcon}>{act.icon}</span>
            </button>
          ))}
        </div>
      )}
      <button
        type="button"
        className={[styles.fabBtn, open && styles.fabOpen].filter(Boolean).join(' ')}
        onClick={() => setOpen(!open)}
      >
        {open ? '×' : '+'}
      </button>
    </div>
  );
};
