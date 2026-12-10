'use client';
import React from 'react';
import styles from './DiffViewer.module.css';

export interface DiffLine {
  type: 'add' | 'remove' | 'same';
  text: string;
}

export interface DiffViewerProps {
  lines?: DiffLine[];
}

export const DiffViewer: React.FC<DiffViewerProps> = ({
  lines = [
    { type: 'same', text: '  grade: "IS 2062 E250"' },
    { type: 'remove', text: '- furnace_temp: 1150 // Celsius' },
    { type: 'add', text: '+ furnace_temp: 1220 // Calibrated target' },
    { type: 'remove', text: '- cooling_water_pressure_bar: 3.8' },
    { type: 'add', text: '+ cooling_water_pressure_bar: 4.2' },
    { type: 'same', text: '  quality_inspector: "Manish Dubey"' }
  ]
}) => {
  return (
    <div className={styles.viewer}>
      <div className={styles.header}>
        <span className={styles.tag}>diff</span>
        <span className={styles.fileName}>telemetry_calibration.json</span>
      </div>
      <pre className={styles.code}>
        {lines.map((l, idx) => (
          <div key={idx} className={[styles.line, styles[l.type]].join(' ')}>
            {l.text}
          </div>
        ))}
      </pre>
    </div>
  );
};
