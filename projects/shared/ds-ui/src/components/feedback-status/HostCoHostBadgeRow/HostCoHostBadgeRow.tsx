'use client';

import React from 'react';
import styles from './HostCoHostBadgeRow.module.css';

export interface HostRoleItem {
  id: string;
  role: 'Host' | 'Co-Host' | 'Moderator' | 'Speaker';
  name: string;
  avatar: string;
}

export interface HostCoHostBadgeRowProps {
  roles?: HostRoleItem[];
  className?: string;
}

export function HostCoHostBadgeRow({
  roles = [
    { id: '1', role: 'Host', name: 'Sarah Lin', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop' },
    { id: '2', role: 'Co-Host', name: 'David Kim', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop' },
    { id: '3', role: 'Moderator', name: 'Zack Taylor', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop' },
  ],
  className = '',
}: HostCoHostBadgeRowProps) {
  const getBadgeClass = (role: string) => {
    switch (role) {
      case 'Host': return styles.badgeHost;
      case 'Co-Host': return styles.badgeCoHost;
      case 'Moderator': return styles.badgeMod;
      default: return styles.badgeSpeaker;
    }
  };

  return (
    <div className={`${styles.container} ${className}`}>
      <span className={styles.sectionTitle}>Stage Leadership</span>
      <div className={styles.row}>
        {roles.map((item) => (
          <div key={item.id} className={styles.pill}>
            <img src={item.avatar} alt={item.name} className={styles.avatar} />
            <div className={styles.details}>
              <span className={styles.name}>{item.name}</span>
              <span className={`${styles.badge} ${getBadgeClass(item.role)}`}>
                {item.role === 'Host' && '👑 '}
                {item.role === 'Co-Host' && '⭐ '}
                {item.role === 'Moderator' && '🛡️ '}
                {item.role}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
