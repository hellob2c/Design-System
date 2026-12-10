import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './UserRoleTag.module.css';

export interface UserRoleTagProps {
  role: string;
  className?: string;
}

export function UserRoleTag({ role, className }: UserRoleTagProps) {
  return <span className={cn(styles.tag, className)}>👤 {role}</span>;
}
