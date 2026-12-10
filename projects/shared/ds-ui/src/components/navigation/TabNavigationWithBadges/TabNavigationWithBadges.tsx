'use client';

import React, { useState } from 'react';
import styles from './TabNavigationWithBadges.module.css';

export function TabNavigationWithBadges() {
  const [active, setActive] = useState('Issues');
  const tabs = [
    { name: 'Overview', count: null },
    { name: 'Issues', count: 12 },
    { name: 'Pull Requests', count: 4 },
    { name: 'Discussions', count: null }
  ];

  return (
    <div className={styles.tabs}>
      {tabs.map((t) => (
        <button
          key={t.name}
          className={active === t.name ? styles.activeTab : styles.tab}
          onClick={() => setActive(t.name)}
        >
          <span>{t.name}</span>
          {t.count !== null && <span className={styles.badge}>{t.count}</span>}
        </button>
      ))}
    </div>
  );
}
