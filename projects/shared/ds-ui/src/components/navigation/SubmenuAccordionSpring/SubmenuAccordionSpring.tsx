'use client';

import React, { useState } from 'react';
import styles from './SubmenuAccordionSpring.module.css';

export interface SubmenuAccordionSpringProps {
  className?: string;
}

export function SubmenuAccordionSpring({ className = '' }: SubmenuAccordionSpringProps) {
  const [open, setOpen] = useState(true);

  return (
    <div className={`${styles.accordion} ${className}`}>
      <div className={styles.header} onClick={() => setOpen(!open)}>
        <span>Advanced Settings</span>
        <span className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}>▼</span>
      </div>
      <div className={`${styles.body} ${open ? styles.bodyOpen : ''}`}>
        <div className={styles.item}>• Custom DNS Resolvers</div>
        <div className={styles.item}>• Webhook Signing Keys</div>
      </div>
    </div>
  );
}
