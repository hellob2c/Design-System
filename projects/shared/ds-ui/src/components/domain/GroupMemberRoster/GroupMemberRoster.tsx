'use client';

import React from 'react';
import styles from './GroupMemberRoster.module.css';

export interface GroupMemberRosterProps {
  className?: string;
}

export function GroupMemberRoster({ className = '' }: GroupMemberRosterProps) {
  const members = [
    { name: 'Sarah Connor', role: 'ADMIN', color: '#ef4444', status: 'Managing cluster edge' },
    { name: 'David Kim', role: 'MODERATOR', color: '#38bdf8', status: 'Reviewing queue' },
    { name: 'Alex River', role: 'MEMBER', color: '#10b981', status: 'Active' },
  ];

  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.header}>
        <span>GROUP MEMBERS</span>
        <span className={styles.count}>3 Online</span>
      </div>
      <div className={styles.list}>
        {members.map((m) => (
          <div key={m.name} className={styles.row}>
            <div className={styles.avatarWrap}>
              <span className={styles.avatar}>👤</span>
              <span className={styles.onlineDot} style={{ background: m.color }} />
            </div>
            <div className={styles.info}>
              <div className={styles.nameRow}>
                <span className={styles.name}>{m.name}</span>
                <span className={styles.roleTag} style={{ color: m.color, borderColor: m.color }}>{m.role}</span>
              </div>
              <span className={styles.status}>{m.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
