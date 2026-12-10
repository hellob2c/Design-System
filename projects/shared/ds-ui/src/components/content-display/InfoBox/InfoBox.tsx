import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './InfoBox.module.css';

export interface InfoBoxProps {
  title: string;
  children: React.ReactNode;
  icon?: string;
  className?: string;
}

export function InfoBox({ title, children, icon = '💡', className }: InfoBoxProps) {
  return (
    <div className={cn(styles.box, className)}>
      <span className={styles.icon}>{icon}</span>
      <div className={styles.body}>
        <strong className={styles.title}>{title}</strong>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
