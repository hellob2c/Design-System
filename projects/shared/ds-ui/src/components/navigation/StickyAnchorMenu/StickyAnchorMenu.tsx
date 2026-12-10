import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './StickyAnchorMenu.module.css';

export interface StickyAnchorMenuProps {
  sections: { id: string; label: string }[];
  className?: string;
}

export function StickyAnchorMenu({ sections = [], className }: StickyAnchorMenuProps) {
  return (
    <nav className={cn(styles.menu, className)}>
      {sections.map((s) => (
        <a key={s.id} href={`#${s.id}`} className={styles.link}>
          # {s.label}
        </a>
      ))}
    </nav>
  );
}
