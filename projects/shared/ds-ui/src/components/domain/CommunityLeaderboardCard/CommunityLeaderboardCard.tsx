'use client';

import React, { useState } from 'react';
import styles from './CommunityLeaderboardCard.module.css';

export interface LeaderboardUser {
  rank: number;
  name: string;
  avatar: string;
  karma: number;
  badge?: string;
}

export interface CommunityLeaderboardCardProps {
  period?: 'This Week' | 'All Time';
  users?: LeaderboardUser[];
  className?: string;
}

export function CommunityLeaderboardCard({
  period = 'This Week',
  users = [
    { rank: 1, name: 'Alice Walker', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop', karma: 12480, badge: '🏆 Legend' },
    { rank: 2, name: 'Tate McRae', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop', karma: 9850, badge: '🥈 Master' },
    { rank: 3, name: 'Liam Vance', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop', karma: 8120, badge: '🥉 Star' },
    { rank: 4, name: 'Maya Lin', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop', karma: 6490 },
    { rank: 5, name: 'Devon Miles', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop', karma: 5310 },
  ],
  className = '',
}: CommunityLeaderboardCardProps) {
  const [activeTab, setActiveTab] = useState<'weekly' | 'allTime'>('weekly');

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.header}>
        <div>
          <h4 className={styles.title}>Top Contributors</h4>
          <span className={styles.subtitle}>Community reputation leaderboard</span>
        </div>
        <div className={styles.tabToggle}>
          <button
            className={`${styles.tabBtn} ${activeTab === 'weekly' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('weekly')}
          >
            Weekly
          </button>
          <button
            className={`${styles.tabBtn} ${activeTab === 'allTime' ? styles.tabActive : ''}`}
            onClick={() => setActiveTab('allTime')}
          >
            All-Time
          </button>
        </div>
      </div>

      <div className={styles.list}>
        {users.map((u) => (
          <div key={u.rank} className={`${styles.row} ${u.rank <= 3 ? styles.topRank : ''}`}>
            <span className={styles.rankNum}>#{u.rank}</span>
            <img src={u.avatar} alt={u.name} className={styles.avatar} />
            <div className={styles.userInfo}>
              <span className={styles.userName}>{u.name}</span>
              {u.badge && <span className={styles.badge}>{u.badge}</span>}
            </div>
            <div className={styles.karma}>
              <span className={styles.karmaVal}>{u.karma.toLocaleString()}</span>
              <span className={styles.karmaLabel}>XP</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
