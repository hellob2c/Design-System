'use client';
import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './Chip.module.css';

export interface ChipProps {
  label: string;
  avatar?: React.ReactNode;
  onDelete?: () => void;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Chip({ label, avatar, onDelete, selected, onClick, className }: ChipProps) {
  return (
    <div
      className={cn(
        styles.chip,
        selected && styles.selected,
        onClick && styles.clickable,
        className
      )}
      onClick={onClick}
    >
      {avatar && <span className={styles.avatarWrap}>{avatar}</span>}
      <span className={styles.label}>{label}</span>
      {onDelete && (
        <button
          type="button"
          className={styles.deleteBtn}
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          aria-label="Remove chip"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      )}
    </div>
  );
}
