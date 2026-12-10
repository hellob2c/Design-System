'use client';

import React from 'react';
import styles from './WeeklyActiveMemberGraph.module.css';

export interface DayMetric {
  day: string;
  active: number;
}

export interface WeeklyActiveMemberGraphProps {
  days?: DayMetric[];
  className?: string;
}

export function WeeklyActiveMemberGraph({
  days = [
    { day: 'Mon', active: 340 },
    { day: 'Tue', active: 420 },
    { day: 'Wed', active: 510 },
    { day: 'Thu', active: 480 },
    { day: 'Fri', active: 620 },
    { day: 'Sat', active: 780 },
    { day: 'Sun', active: 850 },
  ],
  className = '',
}: WeeklyActiveMemberGraphProps) {
  const maxActive = Math.max(...days.map((d) => d.active), 1);
  const total = days.reduce((acc, d) => acc + d.active, 0);

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.header}>
        <div>
          <h4 className={styles.title}>Weekly Active Members</h4>
          <span className={styles.subtitle}>7-day community engagement pulse</span>
        </div>
        <div className={styles.totalBox}>
          <span className={styles.totalVal}>{total.toLocaleString()}</span>
          <span className={styles.totalLbl}>interactions</span>
        </div>
      </div>

      <div className={styles.chart}>
        {days.map((d) => {
          const heightPct = Math.round((d.active / maxActive) * 100);
          return (
            <div key={d.day} className={styles.col}>
              <div className={styles.barTrack}>
                <div
                  className={styles.bar}
                  style={{ height: `${heightPct}%` }}
                  title={`${d.day}: ${d.active} active members`}
                />
              </div>
              <span className={styles.dayLabel}>{d.day}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
