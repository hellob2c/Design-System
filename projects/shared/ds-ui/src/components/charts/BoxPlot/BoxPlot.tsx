'use client';
import React from 'react';
import styles from './BoxPlot.module.css';

export interface BoxPlotProps {
  label?: string;
  min?: number;
  q1?: number;
  median?: number;
  q3?: number;
  max?: number;
  unit?: string;
}

export const BoxPlot: React.FC<BoxPlotProps> = ({
  label = 'Tensile Strength Variance (MPa)',
  min = 480,
  q1 = 510,
  median = 535,
  q3 = 560,
  max = 590,
  unit = 'MPa'
}) => {
  return (
    <div className={styles.wrapper}>
      <span className={styles.label}>{label}</span>
      <div className={styles.plotArea}>
        <div className={styles.whiskerLine} />
        <div className={styles.whiskerMin} />
        <div className={styles.whiskerMax} />
        <div className={styles.box} style={{ left: '25%', width: '50%' }}>
          <div className={styles.medianLine} style={{ left: '50%' }} />
        </div>
      </div>
      <div className={styles.statsRow}>
        <span>Min: {min}</span>
        <span>Median: {median}</span>
        <span>Max: {max} {unit}</span>
      </div>
    </div>
  );
};
