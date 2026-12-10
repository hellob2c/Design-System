import React, { type ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './ButtonGroup.module.css';

export interface ButtonGroupProps {
  children: ReactNode;
  className?: string;
}

export function ButtonGroup({ children, className }: ButtonGroupProps) {
  return <div className={cn(styles.group, className)} role="group">{children}</div>;
}

