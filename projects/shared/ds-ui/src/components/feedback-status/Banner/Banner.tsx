'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './Banner.module.css';

export interface BannerProps {
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  variant?: 'info' | 'warning' | 'success' | 'alert';
  dismissible?: boolean;
  className?: string;
}

export function Banner({
  title,
  description,
  action,
  variant = 'info',
  dismissible = true,
  className,
}: BannerProps) {
  const [closed, setClosed] = useState(false);
  if (closed) return null;

  return (
    <div className={cn(styles.banner, styles[variant], className)} role="status">
      <div className={styles.content}>
        <strong className={styles.title}>{title}</strong>
        {description && <span className={styles.desc}>{description}</span>}
      </div>
      <div className={styles.actions}>
        {action && (
          <button type="button" className={styles.actionBtn} onClick={action.onClick}>
            {action.label}
          </button>
        )}
        {dismissible && (
          <button
            type="button"
            className={styles.closeBtn}
            onClick={() => setClosed(true)}
            aria-label="Dismiss banner"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
