'use client';

import React, { useState } from 'react';
import styles from './MultiLevelTreeMenu.module.css';

export function MultiLevelTreeMenu() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ org: true });

  const toggle = (k: string) => setExpanded(prev => ({ ...prev, [k]: !prev[k] }));

  return (
    <div className={styles.container}>
      <div className={styles.header} onClick={() => toggle('org')}>
        <span>{expanded.org ? '▼' : '▶'} Organization Settings</span>
      </div>
      {expanded.org && (
        <div className={styles.sub}>
          <div className={styles.item}>• Members & Roles</div>
          <div className={styles.item}>• SSO & SAML Auth</div>
          <div className={styles.item}>• Invoicing & Billing</div>
        </div>
      )}
    </div>
  );
}
