'use client';

import React, { useState } from 'react';
import styles from './InteractiveBreadcrumbNav.module.css';

export interface InteractiveBreadcrumbNavProps {
  crumbs?: string[];
}

export function InteractiveBreadcrumbNav({ crumbs = ['Projects', 'Enterprise Cloud', 'Production Clusters', 'Nodes'] }: InteractiveBreadcrumbNavProps) {
  return (
    <div className={styles.bar}>
      {crumbs.map((c, i) => (
        <React.Fragment key={c}>
          <span className={i === crumbs.length - 1 ? styles.active : styles.crumb}>{c}</span>
          {i < crumbs.length - 1 && <span className={styles.sep}>/</span>}
        </React.Fragment>
      ))}
    </div>
  );
}
