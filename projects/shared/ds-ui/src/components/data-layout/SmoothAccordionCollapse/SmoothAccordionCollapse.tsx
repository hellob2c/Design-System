'use client';

import React, { useState } from 'react';
import styles from './SmoothAccordionCollapse.module.css';

export interface SmoothAccordionCollapseProps {
  className?: string;
}

export function SmoothAccordionCollapse({ className = '' }: SmoothAccordionCollapseProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`${styles.wrap} ${className}`}>
      <div className={styles.header} onClick={() => setOpen(!open)}>
        <span>Zero-Downtime Migration FAQ</span>
        <span className={`${styles.icon} ${open ? styles.iconOpen : ''}`}>▼</span>
      </div>
      <div className={`${styles.content} ${open ? styles.contentOpen : ''}`}>
        <p>Traffic is shifted transparently across healthy edge pods with zero packet drop.</p>
      </div>
    </div>
  );
}
