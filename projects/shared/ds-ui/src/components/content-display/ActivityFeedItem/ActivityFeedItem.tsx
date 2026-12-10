import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './ActivityFeedItem.module.css';

export interface ActivityFeedItemProps {
  actor: string;
  action: string;
  target?: string;
  time: string;
  avatarSrc?: string;
  className?: string;
}

export function ActivityFeedItem({ actor, action, target, time, className }: ActivityFeedItemProps) {
  return (
    <div className={cn(styles.item, className)}>
      <span className={styles.bullet}>•</span>
      <div className={styles.content}>
        <p className={styles.text}>
          <strong>{actor}</strong> {action} {target && <span className={styles.target}>{target}</span>}
        </p>
        <span className={styles.time}>{time}</span>
      </div>
    </div>
  );
}
