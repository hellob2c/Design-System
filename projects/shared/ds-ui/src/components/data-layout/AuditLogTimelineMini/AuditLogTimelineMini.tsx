'use client';

import React from 'react';
import styles from './AuditLogTimelineMini.module.css';

export interface AuditLogEntry {
  id: string;
  moderator: string;
  action: string;
  target: string;
  time: string;
  type: 'warn' | 'ban' | 'delete' | 'setting';
}

export interface AuditLogTimelineMiniProps {
  entries?: AuditLogEntry[];
  className?: string;
}

export function AuditLogTimelineMini({
  entries = [
    { id: '1', moderator: 'ModSarah', action: 'Banned member', target: '@bot_army_01', time: '10m ago', type: 'ban' },
    { id: '2', moderator: 'AutoMod', action: 'Deleted spam post', target: '#announcements', time: '25m ago', type: 'delete' },
    { id: '3', moderator: 'ModDave', action: 'Issued official strike to', target: '@troll_99', time: '1h ago', type: 'warn' },
    { id: '4', moderator: 'AdminAlex', action: 'Updated group privacy to', target: 'Private / Approval only', time: '3h ago', type: 'setting' },
  ],
  className = '',
}: AuditLogTimelineMiniProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'ban': return '🔨';
      case 'delete': return '🗑️';
      case 'warn': return '⚠️';
      default: return '⚙️';
    }
  };

  return (
    <div className={`${styles.timelineContainer} ${className}`}>
      <div className={styles.header}>
        <span className={styles.title}>Moderation Audit Stream</span>
        <span className={styles.liveTag}>LIVE LOG</span>
      </div>

      <div className={styles.list}>
        {entries.map((item) => (
          <div key={item.id} className={styles.row}>
            <div className={styles.iconNode}>{getIcon(item.type)}</div>
            <div className={styles.content}>
              <div className={styles.desc}>
                <span className={styles.modName}>{item.moderator}</span>{' '}
                <span className={styles.actionText}>{item.action}</span>{' '}
                <span className={styles.targetText}>{item.target}</span>
              </div>
              <span className={styles.timestamp}>{item.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
