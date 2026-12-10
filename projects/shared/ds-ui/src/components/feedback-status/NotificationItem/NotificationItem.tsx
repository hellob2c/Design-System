import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './NotificationItem.module.css';

export interface NotificationItemProps {
  title: string;
  description: string;
  time: string;
  unread?: boolean;
  onClick?: () => void;
  className?: string;
}

export function NotificationItem({ title, description, time, unread = false, onClick, className }: NotificationItemProps) {
  return (
    <div className={cn(styles.item, unread && styles.unread, className)} onClick={onClick}>
      <div className={styles.header}>
        <strong className={styles.title}>{title}</strong>
        {unread && <span className={styles.dot} />}
      </div>
      <p className={styles.desc}>{description}</p>
      <span className={styles.time}>{time}</span>
    </div>
  );
}
