import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './AudioWaveVisualizer.module.css';

export interface AudioWaveVisualizerProps {
  className?: string;
}

export function AudioWaveVisualizer({ className }: AudioWaveVisualizerProps) {
  return (
    <div className={cn(styles.visualizer, className)}>
      {Array.from({ length: 12 }).map((_, i) => (
        <span key={i} className={styles.bar} style={{ animationDelay: `${i * 0.1}s` }} />
      ))}
    </div>
  );
}
