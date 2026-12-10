'use client';
import React from 'react';
import styles from './TreemapChart.module.css';

export interface TreemapNode {
  label: string;
  pct: string;
  color: string;
  flex: number;
}

export interface TreemapChartProps {
  title?: string;
  nodes?: TreemapNode[];
}

export const TreemapChart: React.FC<TreemapChartProps> = ({
  title = 'Inventory Distribution by Grade',
  nodes = [
    { label: 'Hot Rolled Coils', pct: '44%', color: '#3b82f6', flex: 44 },
    { label: 'TMT 550D Rebars', pct: '32%', color: '#f47920', flex: 32 },
    { label: 'Wire Rods', pct: '14%', color: '#10b981', flex: 14 },
    { label: 'Special Plates', pct: '10%', color: '#8b5cf6', flex: 10 }
  ]
}) => {
  return (
    <div className={styles.wrapper}>
      {title && <span className={styles.title}>{title}</span>}
      <div className={styles.grid}>
        {nodes.map(n => (
          <div key={n.label} className={styles.tile} style={{ flex: n.flex, background: n.color }}>
            <span className={styles.name}>{n.label}</span>
            <span className={styles.pct}>{n.pct}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
