'use client';

import React, { useState } from 'react';
import styles from './JsonSchemaValidatorCard.module.css';

export interface JsonSchemaValidatorCardProps {
  className?: string;
}

export function JsonSchemaValidatorCard({ className = '' }: JsonSchemaValidatorCardProps) {
  const [jsonText, setJsonText] = useState('{\n  "id": "usr_882",\n  "tier": "enterprise",\n  "active": true\n}');
  let isValid = true;
  let parsedKeys = 0;

  try {
    const obj = JSON.parse(jsonText);
    parsedKeys = Object.keys(obj).length;
  } catch {
    isValid = false;
  }

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.top}>
        <span className={styles.title}>JSON Payload Inspector</span>
        <span className={isValid ? styles.badgeValid : styles.badgeInvalid}>
          {isValid ? `✓ Valid JSON (${parsedKeys} keys)` : '✕ Syntax Error'}
        </span>
      </div>
      <textarea
        className={styles.editor}
        rows={3}
        value={jsonText}
        onChange={(e) => setJsonText(e.target.value)}
        spellCheck={false}
      />
    </div>
  );
}
