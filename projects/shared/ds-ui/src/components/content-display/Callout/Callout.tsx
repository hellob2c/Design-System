import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './Callout.module.css';

export interface CalloutProps {
  title?: string;
  icon?: React.ReactNode;
  variant?: 'note' | 'tip' | 'warning' | 'danger';
  children: React.ReactNode;
  className?: string;
}

export function Callout({
  title,
  icon,
  variant = 'note',
  children,
  className,
}: CalloutProps) {
  return (
    <div className={cn(styles.callout, styles[variant], className)}>
      <div className={styles.header}>
        {icon && <span className={styles.icon}>{icon}</span>}
        {title && <span className={styles.title}>{title}</span>}
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
