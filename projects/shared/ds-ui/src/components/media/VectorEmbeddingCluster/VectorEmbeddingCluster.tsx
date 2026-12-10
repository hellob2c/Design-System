'use client';

import React, { useState } from 'react';
import styles from './VectorEmbeddingCluster.module.css';

export interface VectorEmbeddingClusterProps {
  className?: string;
}

export function VectorEmbeddingCluster({ className = '' }: VectorEmbeddingClusterProps) {
  const [selectedPoint, setSelectedPoint] = useState<string>('auth-flow');

  const points = [
    { id: 'auth-flow', label: 'OAuth 2.0 PKCE', score: 0.94, x: 25, y: 35 },
    { id: 'jwt-verify', label: 'JWT Signature Verify', score: 0.89, x: 38, y: 28 },
    { id: 'billing-mrr', label: 'Stripe Webhook Event', score: 0.42, x: 75, y: 65 },
    { id: 'db-pool', label: 'Postgres Connection Pool', score: 0.51, x: 65, y: 78 }
  ];

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.header}>
        <span className={styles.title}>Semantic Embedding Space (Cosine Dist)</span>
        <span className={styles.index}>1536 dims (text-embedding-3-small)</span>
      </div>

      <div className={styles.canvas}>
        {points.map((p) => {
          const isAct = selectedPoint === p.id;
          return (
            <button
              key={p.id}
              type="button"
              className={`${styles.node} ${isAct ? styles.nodeActive : ''}`}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              onClick={() => setSelectedPoint(p.id)}
            >
              <span className={styles.nodePoint} />
              <span className={styles.nodeLabel}>{p.label}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.infoRow}>
        <span>Selected: <strong>{points.find(p => p.id === selectedPoint)?.label}</strong></span>
        <span>Similarity: <strong>{points.find(p => p.id === selectedPoint)?.score}</strong></span>
      </div>
    </div>
  );
}
