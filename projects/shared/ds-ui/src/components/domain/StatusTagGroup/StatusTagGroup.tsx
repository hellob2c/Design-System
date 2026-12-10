import React from 'react';
import styles from './StatusTagGroup.module.css';

export interface StatusTagGroupProps {
  items?: { label: string; tone: 'neutral' | 'success' | 'warning' | 'error' | 'info' }[];
}

export const StatusTagGroup: React.FC<StatusTagGroupProps> = ({
  items = [
    { label: 'Published', tone: 'success' },
    { label: 'Pending Review', tone: 'warning' },
    { label: 'Failed Checks', tone: 'error' },
    { label: 'Draft', tone: 'neutral' },
    { label: 'Syncing', tone: 'info' }
  ]
}) => {
  return (
    <div className={styles.group}>
      {items.map((it, idx) => (
        <span key={idx} className={[styles.tag, styles[it.tone]].filter(Boolean).join(' ')}>
          <span className={styles.dot} />
          {it.label}
        </span>
      ))}
    </div>
  );
};
