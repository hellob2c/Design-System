'use client';

import React, { useState } from 'react';
import styles from './CronExpressionGenerator.module.css';

export interface CronExpressionGeneratorProps {
  className?: string;
}

export function CronExpressionGenerator({ className = '' }: CronExpressionGeneratorProps) {
  const [expr, setExpr] = useState('0 12 * * MON-FRI');

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>Cron Rule Generator</span>
        <code className={styles.code}>{expr}</code>
      </div>
      <div className={styles.presets}>
        <button type="button" onClick={() => setExpr('*/15 * * * *')}>Every 15 mins</button>
        <button type="button" onClick={() => setExpr('0 12 * * MON-FRI')}>Noon Weekdays</button>
        <button type="button" onClick={() => setExpr('0 0 1 * *')}>Monthly</button>
      </div>
      <p className={styles.desc}>Executes job every weekday at 12:00 PM UTC.</p>
    </div>
  );
}
