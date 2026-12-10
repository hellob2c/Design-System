'use client';

import React from 'react';
import styles from './TierFeatureComparisonGrid.module.css';

export interface TierFeatureComparisonGridProps {
  className?: string;
}

export function TierFeatureComparisonGrid({ className = '' }: TierFeatureComparisonGridProps) {
  return (
    <div className={`${styles.box} ${className}`}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Feature</th>
            <th>Starter</th>
            <th>Pro</th>
            <th>Scale</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Edge Concurrency</td>
            <td>10</td>
            <td>100</td>
            <td>Unlimited</td>
          </tr>
          <tr>
            <td>Custom Domain SSL</td>
            <td>✓</td>
            <td>✓</td>
            <td>✓</td>
          </tr>
          <tr>
            <td>Dedicated SLA (99.99%)</td>
            <td>✕</td>
            <td>✕</td>
            <td>✓</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
