import React from 'react';
import styles from './ActivityHeatmapMini.module.css';

export interface ActivityHeatmapMiniProps {
  levels?: number[];
  title?: string;
}

export const ActivityHeatmapMini: React.FC<ActivityHeatmapMiniProps> = ({
  levels = [1, 2, 0, 3, 4, 2, 1, 0, 4, 3, 2, 1, 0, 2, 3, 4, 1, 0, 2, 4, 3],
  title = '7-Day Activity Matrix'
}) => {
  return (
    <div className={styles.wrapper}>
      {title && <span className={styles.title}>{title}</span>}
      <div className={styles.grid}>
        {levels.map((lvl, i) => (
          <div
            key={i}
            className={[styles.cell, styles['lvl' + lvl]].filter(Boolean).join(' ')}
            title={'Day ' + (i + 1) + ': Level ' + lvl}
          />
        ))}
      </div>
    </div>
  );
};
