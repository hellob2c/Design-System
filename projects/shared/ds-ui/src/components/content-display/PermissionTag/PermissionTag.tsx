import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './PermissionTag.module.css';

export interface PermissionTagProps {
  role: 'admin' | 'dispatcher' | 'viewer';
  className?: string;
}

export function PermissionTag({ role = 'dispatcher', className }: PermissionTagProps) {
  return <span className={cn(styles.tag, styles[role], className)}>{role}</span>;
}
