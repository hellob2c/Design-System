'use client';

import React from 'react';
import styles from './AiContextWindowVisualizer.module.css';

export interface AiContextWindowVisualizerProps {
  maxContext?: number;
  systemTokens?: number;
  historyTokens?: number;
  toolTokens?: number;
  className?: string;
}

export function AiContextWindowVisualizer({
  maxContext = 128000,
  systemTokens = 12400,
  historyTokens = 48200,
  toolTokens = 18600,
  className = ''
}: AiContextWindowVisualizerProps) {
  const totalUsed = systemTokens + historyTokens + toolTokens;
  const pct = Math.min(100, (totalUsed / maxContext) * 100);

  const sysPct = (systemTokens / maxContext) * 100;
  const histPct = (historyTokens / maxContext) * 100;
  const toolPct = (toolTokens / maxContext) * 100;

  return (
    <div className={`${styles.container} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>Context Window Memory</span>
        <span className={styles.fraction}>
          {(totalUsed / 1000).toFixed(1)}k / {(maxContext / 1000).toFixed(0)}k ({pct.toFixed(0)}%)
        </span>
      </div>

      <div className={styles.barStack}>
        <div className={styles.segSystem} style={{ width: `${sysPct}%` }} title="System Instructions" />
        <div className={styles.segHistory} style={{ width: `${histPct}%` }} title="Conversation Context" />
        <div className={styles.segTools} style={{ width: `${toolPct}%` }} title="Tool Call Artifacts" />
      </div>

      <div className={styles.legend}>
        <div className={styles.legendItem}><span className={styles.dotSys} /> System: {(systemTokens / 1000).toFixed(1)}k</div>
        <div className={styles.legendItem}><span className={styles.dotHist} /> History: {(historyTokens / 1000).toFixed(1)}k</div>
        <div className={styles.legendItem}><span className={styles.dotTools} /> Tools: {(toolTokens / 1000).toFixed(1)}k</div>
      </div>
    </div>
  );
}
