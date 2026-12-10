'use client';
import React, { useState } from 'react';
import styles from './BottomNavigation.module.css';

export interface BottomNavItem {
  id: string;
  label: string;
  icon: string;
}

export interface BottomNavigationProps {
  items?: BottomNavItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
  items = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'telemetry', label: 'Telemetry', icon: '📈' },
    { id: 'dispatch', label: 'Dispatches', icon: '🚛' },
    { id: 'profile', label: 'Profile', icon: '👤' }
  ],
  activeId: initialActive = 'telemetry',
  onSelect
}) => {
  const [active, setActive] = useState(initialActive);

  return (
    <div className={styles.bar}>
      {items.map((it, idx) => {
        const isSel = it.id === active;
        return (
          <button
            key={`bnav-${it.id || idx}`}
            type="button"
            className={[styles.navBtn, isSel && styles.activeBtn].filter(Boolean).join(' ')}
            onClick={() => {
              setActive(it.id);
              onSelect?.(it.id);
            }}
          >
            <span className={styles.icon}>{it.icon}</span>
            <span className={styles.label}>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
};
