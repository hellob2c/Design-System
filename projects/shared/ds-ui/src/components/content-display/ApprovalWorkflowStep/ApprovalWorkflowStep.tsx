'use client';
import React from 'react';
import styles from './ApprovalWorkflowStep.module.css';

export interface WorkflowRole {
  role: string;
  name: string;
  status: 'approved' | 'current' | 'pending';
}

export interface ApprovalWorkflowStepProps {
  chain?: WorkflowRole[];
}

export const ApprovalWorkflowStep: React.FC<ApprovalWorkflowStepProps> = ({
  chain = [
    { role: 'Shift Lead', name: 'Jai Sharma', status: 'approved' },
    { role: 'Quality Head', name: 'Vikram Kumar', status: 'current' },
    { role: 'Dispatch GM', name: 'Pending Sign', status: 'pending' }
  ]
}) => {
  return (
    <div className={styles.wrapper}>
      {chain.map((c, i) => (
        <div key={i} className={styles.step}>
          <div className={[styles.badge, styles[c.status]].join(' ')}>
            {c.status === 'approved' ? '✓' : i + 1}
          </div>
          <div className={styles.info}>
            <span className={styles.role}>{c.role}</span>
            <span className={styles.name}>{c.name}</span>
          </div>
        </div>
      ))}
    </div>
  );
};
