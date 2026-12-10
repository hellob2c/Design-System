'use client';

import React, { useState } from 'react';
import styles from './GraphqlQueryBuilder.module.css';

export interface GraphqlQueryBuilderProps {
  initialFields?: Record<string, boolean>;
}

export function GraphqlQueryBuilder({
  initialFields = { id: true, name: true, email: true, role: false, team: true }
}: GraphqlQueryBuilderProps) {
  const [fields, setFields] = useState<Record<string, boolean>>(initialFields);

  const toggle = (k: string) => {
    setFields(prev => ({ ...prev, [k]: !prev[k] }));
  };

  const selected = Object.keys(fields).filter(k => fields[k]);

  return (
    <div className={styles.container}>
      <div className={styles.top}>
        <span className={styles.title}>GraphQL Projection</span>
        <span className={styles.schema}>Type: UserEntity</span>
      </div>
      <div className={styles.badges}>
        {Object.keys(fields).map((k) => (
          <button
            key={k}
            className={fields[k] ? styles.activeBadge : styles.badge}
            onClick={() => toggle(k)}
          >
            {fields[k] ? `✓ ${k}` : `+ ${k}`}
          </button>
        ))}
      </div>
      <pre className={styles.codeBlock}>
{`query GetUser {
  user(id: $id) {
    ${selected.join('\n    ')}
  }
}`}
      </pre>
    </div>
  );
}
