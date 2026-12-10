import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './AnchorNavigation.module.css';

export interface AnchorLink {
  href: string;
  label: string;
}

export interface AnchorNavigationProps {
  links: AnchorLink[];
  className?: string;
}

export function AnchorNavigation({ links = [], className }: AnchorNavigationProps) {
  return (
    <nav className={cn(styles.nav, className)}>
      {links.map((link) => (
        <a key={link.href} href={link.href} className={styles.link}>
          {link.label}
        </a>
      ))}
    </nav>
  );
}
