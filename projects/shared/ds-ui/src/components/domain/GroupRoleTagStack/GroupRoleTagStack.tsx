'use client';

import React from 'react';
import styles from './GroupRoleTagStack.module.css';

export interface GroupRoleTagStackProps {
  className?: string;
}

export function GroupRoleTagStack({ className = '' }: GroupRoleTagStackProps) {
  const roles = [
    { label: 'OWNER', color: '#ef4444', icon: '👑' },
    { label: 'STAFF MOD', color: '#3b82f6', icon: '🛡️' },
    { label: 'EARLY BACKER', color: '#f59e0b', icon: '⭐' },
    { label: 'CODE REVIEWER', color: '#10b981', icon: '✓' }
  ];

  return (
    <div className={`${styles.wrap} ${className}`}>
      {roles.map((r) => (
        <span key={r.label} className={styles.tag} style={{ borderColor: r.color }}>
          <span>{r.icon}</span>
          <span style={{ color: r.color }}>{r.label}</span>
        </span>
      ))}
    </div>
  );
}
