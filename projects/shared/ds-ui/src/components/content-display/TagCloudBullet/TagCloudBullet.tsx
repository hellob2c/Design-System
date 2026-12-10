import React from 'react';
import styles from './TagCloudBullet.module.css';

export interface TagCloudBulletProps {
  tags?: { label: string; count?: number }[];
  onSelect?: (tag: string) => void;
}

export const TagCloudBullet: React.FC<TagCloudBulletProps> = ({
  tags = [
    { label: 'Next.js', count: 42 },
    { label: 'TypeScript', count: 38 },
    { label: 'Tailwind', count: 25 },
    { label: 'Design System', count: 19 },
    { label: 'React 19', count: 14 }
  ],
  onSelect
}) => {
  return (
    <div className={styles.cloud}>
      {tags.map((t) => (
        <button
          key={t.label}
          type="button"
          className={styles.pill}
          onClick={() => onSelect?.(t.label)}
        >
          <span className={styles.bullet}>•</span>
          <span className={styles.label}>{t.label}</span>
          {t.count !== undefined && <span className={styles.count}>{t.count}</span>}
        </button>
      ))}
    </div>
  );
};
