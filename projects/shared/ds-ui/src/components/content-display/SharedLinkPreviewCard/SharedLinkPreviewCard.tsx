'use client';

import React from 'react';
import styles from './SharedLinkPreviewCard.module.css';

export interface SharedLinkPreviewCardProps {
  url?: string;
  title?: string;
  domain?: string;
  className?: string;
}

export function SharedLinkPreviewCard({
  url = 'https://nextjs.org/blog/next-16',
  title = 'Next.js 16.4 Release Notes — Dynamic IO & Turbopack Core',
  domain = 'nextjs.org',
  className = ''
}: SharedLinkPreviewCardProps) {
  return (
    <a href={url} target="_blank" rel="noreferrer" className={`${styles.card} ${className}`}>
      <div className={styles.thumb}>🔗</div>
      <div className={styles.info}>
        <span className={styles.domain}>{domain}</span>
        <div className={styles.title}>{title}</div>
      </div>
    </a>
  );
}
