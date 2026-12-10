'use client';

import React from 'react';
import styles from './PinnedAppLauncher.module.css';

export interface PinnedAppLauncherProps {
  className?: string;
}

export function PinnedAppLauncher({ className = '' }: PinnedAppLauncherProps) {
  const apps = [
    { name: 'Analytics', icon: '📈' },
    { name: 'Database', icon: '🗄️' },
    { name: 'Deployments', icon: '🚀' },
    { name: 'Security', icon: '🛡️' }
  ];

  return (
    <div className={`${styles.grid} ${className}`}>
      {apps.map((a) => (
        <div key={a.name} className={styles.card}>
          <span className={styles.icon}>{a.icon}</span>
          <span className={styles.name}>{a.name}</span>
        </div>
      ))}
    </div>
  );
}
