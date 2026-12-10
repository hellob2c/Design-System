'use client';
import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './SubNavTabs.module.css';

export interface SubNavTabsProps {
  tabs: (string | { id?: string; label: string })[];
  activeTab?: string;
  onSelect?: (tab: string) => void;
  onSelectTab?: (tab: string) => void;
  className?: string;
}

export function SubNavTabs({ tabs = [], activeTab = '', onSelect, onSelectTab, className }: SubNavTabsProps) {
  const handleSelect = (val: string) => {
    onSelect?.(val);
    onSelectTab?.(val);
  };

  return (
    <div className={cn(styles.bar, className)}>
      {tabs.map((t, idx) => {
        const label = typeof t === 'string' ? t : (t?.label ?? String(idx));
        const key = typeof t === 'string' ? t : (t?.id ?? String(idx));
        return (
          <button
            key={`snt-${key}-${idx}`}
            type="button"
            className={cn(styles.btn, (key === activeTab || label === activeTab) && styles.active)}
            onClick={() => handleSelect(key)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
