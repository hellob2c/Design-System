'use client';

import React from 'react';
import styles from './JwtTokenInspector.module.css';

export interface JwtTokenInspectorProps {
  className?: string;
}

export function JwtTokenInspector({ className = '' }: JwtTokenInspectorProps) {
  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>JWT Token Claims</span>
        <span className={styles.badge}>Expires in 42m</span>
      </div>
      <div className={styles.claims}>
        <div className={styles.row}><span>sub:</span><strong>auth0|usr_9281a4b</strong></div>
        <div className={styles.row}><span>role:</span><strong className={styles.role}>org:admin</strong></div>
        <div className={styles.row}><span>iss:</span><strong>https://auth.company.corp/</strong></div>
      </div>
    </div>
  );
}
