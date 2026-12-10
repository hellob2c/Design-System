'use client';
import React from 'react';
import styles from './RadarChart.module.css';

export interface RadarMetric {
  name: string;
  score: number; // 0 to 100
}

export interface RadarChartProps {
  metrics?: RadarMetric[];
}

export const RadarChart: React.FC<RadarChartProps> = ({
  metrics = [
    { name: 'Tensile Strength', score: 90 },
    { name: 'Elongation', score: 75 },
    { name: 'Hardness', score: 85 },
    { name: 'Impact Resistance', score: 70 },
    { name: 'Weldability', score: 95 }
  ]
}) => {
  return (
    <div className={styles.wrapper}>
      <svg viewBox="0 0 100 100" className={styles.chart}>
        {/* Concentric pentagons */}
        <polygon points="50,15 85,38 72,78 28,78 15,38" fill="none" stroke="#e2e8f0" strokeWidth="1" />
        <polygon points="50,28 73,43 64,68 36,68 27,43" fill="none" stroke="#e2e8f0" strokeWidth="1" />
        
        {/* Data polygon */}
        <polygon
          points="50,20 78,40 68,72 32,74 20,41"
          fill="rgba(244, 121, 32, 0.2)"
          stroke="#f47920"
          strokeWidth="1.8"
        />
        {/* Center dot */}
        <circle cx="50" cy="50" r="1.5" fill="#94a3b8" />
      </svg>
      <div className={styles.legend}>
        {metrics.map(m => (
          <div key={m.name} className={styles.legendRow}>
            <span className={styles.metricName}>{m.name}</span>
            <span className={styles.metricScore}>{m.score}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};
