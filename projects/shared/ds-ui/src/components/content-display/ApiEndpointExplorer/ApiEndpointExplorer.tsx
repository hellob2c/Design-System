'use client';

import React, { useState } from 'react';
import styles from './ApiEndpointExplorer.module.css';

export interface ApiEndpointExplorerProps {
  className?: string;
}

export function ApiEndpointExplorer({ className = '' }: ApiEndpointExplorerProps) {
  const [selectedRoute, setSelectedRoute] = useState('GET /v1/organizations');

  const routes = [
    { method: 'GET', path: '/v1/organizations', auth: 'Bearer', p99: '18ms' },
    { method: 'POST', path: '/v1/billing/checkout', auth: 'Secret', p99: '142ms' },
    { method: 'DELETE', path: '/v1/api-keys/:id', auth: 'Admin', p99: '24ms' }
  ];

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>API Route Manifest</span>
        <span className={styles.spec}>OpenAPI 3.1</span>
      </div>
      <div className={styles.list}>
        {routes.map((r) => {
          const key = `${r.method} ${r.path}`;
          const isAct = selectedRoute === key;
          return (
            <div
              key={key}
              className={`${styles.row} ${isAct ? styles.rowActive : ''}`}
              onClick={() => setSelectedRoute(key)}
            >
              <div className={styles.left}>
                <span className={r.method === 'GET' ? styles.badgeGet : r.method === 'POST' ? styles.badgePost : styles.badgeDel}>
                  {r.method}
                </span>
                <span className={styles.path}>{r.path}</span>
              </div>
              <div className={styles.right}>
                <span className={styles.auth}>{r.auth}</span>
                <span className={styles.p99}>{r.p99}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
