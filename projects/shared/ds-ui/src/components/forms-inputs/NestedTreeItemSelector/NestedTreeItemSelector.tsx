'use client';

import React, { useState } from 'react';
import styles from './NestedTreeItemSelector.module.css';

export interface NestedTreeItemSelectorProps {
  className?: string;
}

export function NestedTreeItemSelector({ className = '' }: NestedTreeItemSelectorProps) {
  const [checked, setChecked] = useState<Record<string, boolean>>({ 'us-east': true, 'us-west': true });

  const toggle = (k: string) => setChecked(prev => ({ ...prev, [k]: !prev[k] }));

  return (
    <div className={`${styles.tree} ${className}`}>
      <div className={styles.parent}>
        <span>📁 AWS Infrastructure (us-east-1)</span>
      </div>
      <div className={styles.childList}>
        <div className={styles.child} onClick={() => toggle('us-east')}>
          <span>{checked['us-east'] ? '☑' : '☐'}</span>
          <span>Edge Router VPC</span>
        </div>
        <div className={styles.child} onClick={() => toggle('us-west')}>
          <span>{checked['us-west'] ? '☑' : '☐'}</span>
          <span>RDS Replica Pool</span>
        </div>
      </div>
    </div>
  );
}
