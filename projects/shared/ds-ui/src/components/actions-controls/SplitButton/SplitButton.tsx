'use client';
import React, { useState, useRef, useEffect } from 'react';
import { cn } from '../../../utils/cn';
import styles from './SplitButton.module.css';

export interface SplitButtonAction {
  label: string;
  onClick: () => void;
}

export interface SplitButtonProps {
  label: string;
  onMainClick: () => void;
  actions: SplitButtonAction[];
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function SplitButton({
  label,
  onMainClick,
  actions = [],
  variant = 'primary',
  className,
}: SplitButtonProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className={cn(styles.container, styles[variant], className)}>
      <button type="button" className={styles.mainBtn} onClick={onMainClick}>
        {label}
      </button>
      <button
        type="button"
        className={styles.menuTrigger}
        onClick={() => setOpen((o) => !o)}
        aria-label="Toggle dropdown options"
      >
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <div className={styles.dropdown}>
          {actions.map((act, i) => (
            <button
              key={i}
              type="button"
              className={styles.dropdownItem}
              onClick={() => {
                act.onClick();
                setOpen(false);
              }}
            >
              {act.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
