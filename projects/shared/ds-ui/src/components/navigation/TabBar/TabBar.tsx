'use client';
import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './TabBar.module.css';

export interface TabBarItem {
  id?: string;
  label?: string;
  badge?: string | number;
}

export interface TabBarProps {
  items?: (string | TabBarItem)[];
  tabs?: (string | TabBarItem)[];
  activeId?: string;
  activeTab?: string;
  onChange?: (id: string) => void;
  onTabChange?: (id: string) => void;
  className?: string;
}

export function TabBar({
  items,
  tabs,
  activeId,
  activeTab,
  onChange,
  onTabChange,
  className
}: TabBarProps) {
  const tabList = tabs || items || [];
  const currentActive = activeId || activeTab || '';

  const handleClick = (id: string) => {
    onChange?.(id);
    onTabChange?.(id);
  };

  return (
    <div className={cn(styles.bar, className)}>
      {tabList.map((it, idx) => {
        const id = typeof it === 'string' ? it : (it?.id || it?.label || String(idx));
        const label = typeof it === 'string' ? it : (it?.label || it?.id || String(idx));
        const badge = typeof it === 'string' ? undefined : it?.badge;
        const isActive = currentActive === id || currentActive === label;

        return (
          <button
            key={id}
            type="button"
            className={cn(styles.tab, isActive && styles.active)}
            onClick={() => handleClick(id)}
          >
            <span>{label}</span>
            {badge !== undefined && <span className={styles.badge}>{badge}</span>}
          </button>
        );
      })}
    </div>
  );
}
