'use client';

import React, { useState } from 'react';
import styles from './MorphingTabBar.module.css';

export interface MorphingTabBarProps {
  tabs?: string[];
  className?: string;
}

export function MorphingTabBar({
  tabs = ['Overview', 'Analytics', 'Deployments', 'Settings'],
  className = ''
}: MorphingTabBarProps) {
  const [active, setActive] = useState(0);

  return (
    <div className={`${styles.bar} ${className}`}>
      {tabs.map((tab, i) => (
        <button
          key={tab}
          type="button"
          className={`${styles.tab} ${active === i ? styles.tabActive : ''}`}
          onClick={() => setActive(i)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
