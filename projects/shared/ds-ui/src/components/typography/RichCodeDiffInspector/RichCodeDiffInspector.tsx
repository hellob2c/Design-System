'use client';

import React from 'react';
import styles from './RichCodeDiffInspector.module.css';

export interface RichCodeDiffInspectorProps {
  className?: string;
}

export function RichCodeDiffInspector({ className = '' }: RichCodeDiffInspectorProps) {
  return (
    <div className={`${styles.diffBox} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>Unified Code Delta</span>
        <span className={styles.stats}>+1 / -1 lines</span>
      </div>
      <div className={styles.codeBlock}>
        <div className={styles.del}>- return await fetch(endpoint, {'{'} cache: &apos;no-store&apos; {'}'});</div>
        <div className={styles.add}>+ return await fetch(endpoint, {'{'} next: {'{'} revalidate: 3600 {'}'} {'}'});</div>
      </div>
    </div>
  );
}
