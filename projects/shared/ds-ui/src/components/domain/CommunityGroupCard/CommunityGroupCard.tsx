'use client';

import React, { useState } from 'react';
import styles from './CommunityGroupCard.module.css';

export interface CommunityGroupCardProps {
  name?: string;
  category?: string;
  membersCount?: number;
  onlineCount?: number;
  description?: string;
  className?: string;
}

export function CommunityGroupCard({
  name = 'AI Engineering & Agents Collective',
  category = 'Technology & AI',
  membersCount = 28400,
  onlineCount = 1420,
  description = 'Global community of builders discussing autonomous LLM workflows, MCP servers, and multi-agent systems.',
  className = ''
}: CommunityGroupCardProps) {
  const [joined, setJoined] = useState(false);

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.cover}>
        <span className={styles.categoryBadge}>{category}</span>
      </div>
      <div className={styles.body}>
        <div className={styles.avatarRow}>
          <div className={styles.avatar}>🤖</div>
          <button
            type="button"
            className={`${styles.joinBtn} ${joined ? styles.joinedBtn : ''}`}
            onClick={() => setJoined(!joined)}
          >
            {joined ? '✓ Joined' : '+ Join Group'}
          </button>
        </div>
        <h4 className={styles.title}>{name}</h4>
        <p className={styles.desc}>{description}</p>
        <div className={styles.metaRow}>
          <span>👥 {membersCount.toLocaleString()} members</span>
          <span className={styles.onlineDot}>● {onlineCount.toLocaleString()} online</span>
        </div>
      </div>
    </div>
  );
}
