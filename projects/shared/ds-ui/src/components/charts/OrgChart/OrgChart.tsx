'use client';
import React from 'react';
import styles from './OrgChart.module.css';

export interface OrgNode {
  title: string;
  role: string;
}

export interface OrgChartProps {
  root?: OrgNode;
  childrenNodes?: OrgNode[];
}

export const OrgChart: React.FC<OrgChartProps> = ({
  root = { title: 'Jai Sharma', role: 'Executive VP Operations' },
  childrenNodes = [
    { title: 'Vikram Kumar', role: 'Furnace Lead' },
    { title: 'Manish Dubey', role: 'Quality & Safety' }
  ]
}) => {
  return (
    <div className={styles.container}>
      <div className={styles.nodeBox}>
        <span className={styles.name}>{root.title}</span>
        <span className={styles.role}>{root.role}</span>
      </div>
      <div className={styles.stemLine} />
      <div className={styles.horizontalBar} />
      <div className={styles.childrenRow}>
        {childrenNodes.map((child, i) => (
          <div key={i} className={styles.childCol}>
            <div className={styles.subStem} />
            <div className={styles.childBox}>
              <span className={styles.name}>{child.title}</span>
              <span className={styles.role}>{child.role}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
