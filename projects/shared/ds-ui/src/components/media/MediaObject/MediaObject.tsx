import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './MediaObject.module.css';

export interface MediaObjectProps {
  media: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export function MediaObject({ media, title, description, action, className }: MediaObjectProps) {
  return (
    <div className={cn(styles.wrapper, className)}>
      <div className={styles.mediaCol}>{media}</div>
      <div className={styles.contentCol}>
        <h4 className={styles.title}>{title}</h4>
        <p className={styles.desc}>{description}</p>
        {action && <div className={styles.actionWrap}>{action}</div>}
      </div>
    </div>
  );
}
