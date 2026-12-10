import React, { type ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './NotificationBadge.module.css';

export interface NotificationBadgeProps {
  count?: number;
  max?: number;
  dot?: boolean;
  color?: string;
  children: ReactNode;
  className?: string;
}

export function NotificationBadge({
  count,
  max = 99,
  dot = false,
  color,
  children,
  className,
}: NotificationBadgeProps) {
  const showBadge = dot || (typeof count === 'number' && count > 0);

  const displayCount = typeof count === 'number' && count > max ? `${max}+` : count;

  return (
    <div className={cn(styles.badgeWrapper, className)}>
      {children}
      {showBadge && (
        <span
          className={cn(styles.badge, dot && styles.dot)}
          style={{ backgroundColor: color }}
        >
          {!dot && displayCount}
        </span>
      )}
    </div>
  );
}

