import React, { type ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Timeline.module.css';

export interface TimelineEvent {
  id: string;
  title: string;
  description?: string;
  time?: string;
  status?: 'completed' | 'active' | 'pending';
  icon?: ReactNode;
}

export interface TimelineProps {
  events: TimelineEvent[];
  className?: string;
}

export function Timeline({ events = [], className }: TimelineProps) {
  return (
    <div className={cn(styles.container, className)}>
      {events.map((ev) => {
        const isCompleted = ev.status === 'completed';
        const isActive = ev.status === 'active';

        return (
          <div key={ev.id} className={styles.item}>
            <div
              className={cn(
                styles.indicator,
                isCompleted && styles.indicatorCompleted,
                isActive && styles.indicatorActive
              )}
            >
              {ev.icon || (
                isCompleted ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : isActive ? (
                  <span className={styles.dot} />
                ) : null
              )}
            </div>
            <div className={styles.content}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <h4 className={styles.title}>{ev.title}</h4>
                {ev.time && <span className={styles.time}>{ev.time}</span>}
              </div>
              {ev.description && <p className={styles.description}>{ev.description}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

