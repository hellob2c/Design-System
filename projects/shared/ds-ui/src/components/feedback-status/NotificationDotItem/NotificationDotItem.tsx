import React from 'react';
import styles from './NotificationDotItem.module.css';

export interface NotificationDotItemProps {
  title?: string;
  message?: string;
  time?: string;
  unread?: boolean;
}

export const NotificationDotItem: React.FC<NotificationDotItemProps> = ({
  title = 'System Alert',
  message = 'Scheduled maintenance is set for Sunday 2:00 AM UTC.',
  time = '10m ago',
  unread = true
}) => {
  return (
    <div className={[styles.item, unread && styles.unread].filter(Boolean).join(' ')}>
      <div className={styles.dotCol}>
        <span className={[styles.dot, unread && styles.activeDot].filter(Boolean).join(' ')} />
      </div>
      <div className={styles.body}>
        <div className={styles.header}>
          <span className={styles.title}>{title}</span>
          <span className={styles.time}>{time}</span>
        </div>
        <p className={styles.message}>{message}</p>
      </div>
    </div>
  );
};
