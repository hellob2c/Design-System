import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './StatusDot.module.css';

export type StatusType = 'online' | 'busy' | 'offline';

export interface StatusDotProps {
  status: StatusType;
  label?: string;
  pulse?: boolean;
  className?: string;
}

export function StatusDot({
  status,
  label,
  pulse = true,
  className,
}: StatusDotProps) {
  const getDotClass = () => {
    if (status === 'online') return styles.dotOnline;
    if (status === 'busy') return styles.dotBusy;
    return styles.dotOffline;
  };

  return (
    <div className={cn(styles.container, className)}>
      <div className={cn(styles.dot, getDotClass())}>
        {pulse && status === 'online' && <span className={styles.pulse} />}
      </div>
      {label && <span className={styles.label}>{label}</span>}
    </div>
  );
}
