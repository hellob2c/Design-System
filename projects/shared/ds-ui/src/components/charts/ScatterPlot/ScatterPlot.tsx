'use client';
import React from 'react';
import styles from './ScatterPlot.module.css';

export interface ScatterPlotProps {
  title?: string;
  points?: { x: number; y: number }[];
}

export const ScatterPlot: React.FC<ScatterPlotProps> = ({
  title = 'Temperature vs. Hardness Correlation',
  points = [
    { x: 20, y: 30 }, { x: 35, y: 45 }, { x: 50, y: 55 },
    { x: 65, y: 60 }, { x: 80, y: 85 }, { x: 40, y: 38 },
    { x: 75, y: 70 }, { x: 25, y: 40 }
  ]
}) => {
  return (
    <div className={styles.wrapper}>
      {title && <span className={styles.title}>{title}</span>}
      <div className={styles.plotArea}>
        {points.map((pt, i) => (
          <div
            key={i}
            className={styles.dot}
            style={{ left: pt.x + '%', bottom: pt.y + '%' }}
            title={`X: ${pt.x}, Y: ${pt.y}`}
          />
        ))}
      </div>
    </div>
  );
};
