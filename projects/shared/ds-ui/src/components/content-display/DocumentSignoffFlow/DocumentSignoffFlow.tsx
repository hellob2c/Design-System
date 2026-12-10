'use client';

import React from 'react';
import styles from './DocumentSignoffFlow.module.css';

export interface DocumentSignoffFlowProps {
  className?: string;
}

export function DocumentSignoffFlow({ className = '' }: DocumentSignoffFlowProps) {
  const approvers = [
    { role: 'Engineering Lead', status: 'Approved', user: 'Maya P.' },
    { role: 'Security Ops', status: 'Approved', user: 'Alex V.' },
    { role: 'Compliance Officer', status: 'Pending Review', user: 'Sarah L.' }
  ];

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.title}>Document Approval Sign-off</div>
      <div className={styles.list}>
        {approvers.map((a) => (
          <div key={a.role} className={styles.row}>
            <div>
              <div className={styles.role}>{a.role}</div>
              <div className={styles.user}>{a.user}</div>
            </div>
            <span className={a.status === 'Approved' ? styles.badgeApp : styles.badgeWait}>
              {a.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
