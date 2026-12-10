'use client';

import React, { useState } from 'react';
import styles from './RaisedHandQueue.module.css';

export interface RaisedHandUser {
  id: string;
  name: string;
  avatar: string;
  role?: string;
  waitTime: string;
}

export interface RaisedHandQueueProps {
  initialUsers?: RaisedHandUser[];
  onInviteToSpeak?: (user: RaisedHandUser) => void;
  onDismiss?: (id: string) => void;
  className?: string;
}

export function RaisedHandQueue({
  initialUsers = [
    { id: '1', name: 'Sophia Chen', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop', role: 'VIP Contributor', waitTime: '2m' },
    { id: '2', name: 'Marcus Brody', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop', role: 'Member', waitTime: '4m' },
    { id: '3', name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop', role: 'Special Guest', waitTime: '5m' },
  ],
  onInviteToSpeak,
  onDismiss,
  className = '',
}: RaisedHandQueueProps) {
  const [users, setUsers] = useState<RaisedHandUser[]>(initialUsers);
  const [invited, setInvited] = useState<string[]>([]);

  const handleInvite = (u: RaisedHandUser) => {
    setInvited((prev) => [...prev, u.id]);
    onInviteToSpeak?.(u);
  };

  const handleDismiss = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    onDismiss?.(id);
  };

  return (
    <div className={`${styles.container} ${className}`}>
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <span className={styles.handIcon}>✋</span>
          <h4 className={styles.title}>Raised Hands Queue</h4>
          <span className={styles.countBadge}>{users.length}</span>
        </div>
        <p className={styles.subtitle}>Audience members requesting stage mic access</p>
      </div>

      {users.length === 0 ? (
        <div className={styles.emptyState}>No members with raised hands right now.</div>
      ) : (
        <ul className={styles.list}>
          {users.map((user, idx) => {
            const isInvited = invited.includes(user.id);
            return (
              <li key={user.id} className={styles.item}>
                <span className={styles.queueRank}>#{idx + 1}</span>
                <img src={user.avatar} alt={user.name} className={styles.avatar} />
                <div className={styles.userInfo}>
                  <div className={styles.nameRow}>
                    <span className={styles.userName}>{user.name}</span>
                    <span className={styles.waitTime}>⏳ {user.waitTime}</span>
                  </div>
                  {user.role && <span className={styles.role}>{user.role}</span>}
                </div>
                <div className={styles.actions}>
                  <button
                    className={`${styles.inviteBtn} ${isInvited ? styles.invitedBtn : ''}`}
                    onClick={() => handleInvite(user)}
                    disabled={isInvited}
                  >
                    {isInvited ? '✓ Invited' : 'Invite'}
                  </button>
                  <button
                    className={styles.dismissBtn}
                    onClick={() => handleDismiss(user.id)}
                    title="Dismiss request"
                  >
                    ✕
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
