'use client';

import React from 'react';
import styles from './AiConfidenceScorecard.module.css';

export interface AiConfidenceScorecardProps {
  confidence?: number;
  hallucinationRisk?: 'Low' | 'Medium' | 'High';
  sourceCitations?: number;
  className?: string;
}

export function AiConfidenceScorecard({
  confidence = 94.8,
  hallucinationRisk = 'Low',
  sourceCitations = 12,
  className = ''
}: AiConfidenceScorecardProps) {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.top}>
        <div className={styles.gauge}>
          <span className={styles.score}>{confidence}%</span>
          <span className={styles.label}>Fact Confidence</span>
        </div>
        <div className={styles.riskBadge}>
          <span className={styles.dot} />
          <span>{hallucinationRisk} Hallucination Risk</span>
        </div>
      </div>
      <div className={styles.track}>
        <div className={styles.fill} style={{ width: `${confidence}%` }} />
      </div>
      <div className={styles.footer}>
        <span>Verified against {sourceCitations} trusted vector embeddings</span>
        <button type="button" className={styles.inspectBtn}>Inspect Citations</button>
      </div>
    </div>
  );
}
