import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './InputAddonGroup.module.css';

export interface InputAddonGroupProps {
  leftAddon?: React.ReactNode;
  rightAddon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function InputAddonGroup({ leftAddon, rightAddon, children, className }: InputAddonGroupProps) {
  return (
    <div className={cn(styles.group, className)}>
      {leftAddon && <div className={styles.addon}>{leftAddon}</div>}
      <div className={styles.control}>{children}</div>
      {rightAddon && <div className={styles.addon}>{rightAddon}</div>}
    </div>
  );
}
