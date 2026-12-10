'use client';

import React, { useState } from 'react';
import styles from './CronScheduleBuilder.module.css';

export interface CronScheduleBuilderProps {
  initialCadence?: string;
}

export function CronScheduleBuilder({ initialCadence = 'daily' }: CronScheduleBuilderProps) {
  const [cadence, setCadence] = useState(initialCadence);
  const [time, setTime] = useState('09:00');

  const getCron = () => {
    const [h, m] = time.split(':');
    if (cadence === 'hourly') return '0 * * * *';
    if (cadence === 'daily') return `${m} ${h} * * *`;
    if (cadence === 'weekdays') return `${m} ${h} * * 1-5`;
    return `${m} ${h} 1 * *`;
  };

  return (
    <div className={styles.box}>
      <div className={styles.top}>
        <span className={styles.label}>Cron Interval Scheduler</span>
        <code className={styles.cronDisplay}>{getCron()}</code>
      </div>
      <div className={styles.controls}>
        <select className={styles.select} value={cadence} onChange={(e) => setCadence(e.target.value)}>
          <option value="hourly">Every Hour</option>
          <option value="daily">Every Day</option>
          <option value="weekdays">Every Weekday (Mon-Fri)</option>
          <option value="monthly">Monthly (1st)</option>
        </select>
        {cadence !== 'hourly' && (
          <input
            type="time"
            className={styles.timeInput}
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        )}
      </div>
    </div>
  );
}
