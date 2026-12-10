import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './AnnouncementBar.module.css';

export interface AnnouncementBarProps {
  badge?: string;
  message: string;
  linkText?: string;
  linkHref?: string;
  className?: string;
}

export function AnnouncementBar({
  badge,
  message,
  linkText,
  linkHref = '#',
  className,
}: AnnouncementBarProps) {
  return (
    <div className={cn(styles.bar, className)}>
      {badge && <span className={styles.badge}>{badge}</span>}
      <span className={styles.message}>{message}</span>
      {linkText && (
        <a href={linkHref} className={styles.link}>
          {linkText} &rarr;
        </a>
      )}
    </div>
  );
}
