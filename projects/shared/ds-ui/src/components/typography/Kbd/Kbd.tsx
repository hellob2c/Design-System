import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './Kbd.module.css';

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

export function Kbd({ children, className, ...props }: KbdProps) {
  return (
    <kbd className={cn(styles.kbd, className)} {...props}>
      {children}
    </kbd>
  );
}
