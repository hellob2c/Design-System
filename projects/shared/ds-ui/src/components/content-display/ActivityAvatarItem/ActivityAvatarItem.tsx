import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './ActivityAvatarItem.module.css';

export interface ActivityAvatarItemProps {
  initials: string;
  title: string;
  time: string;
  className?: string;
}

export function ActivityAvatarItem({ initials, title, time, className }: ActivityAvatarItemProps) {
  return (
    <div className={cn(styles.item, className)}>
      <span className={styles.avatar}>{initials}</span>
      <div className={styles.info}>
        <span className={styles.title}>{title}</span>
        <span className={styles.time}>{time}</span>
      </div>
    </div>
  );
}
