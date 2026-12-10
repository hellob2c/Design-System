'use client';
import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './CodeEditorPreview.module.css';

export interface CodeEditorPreviewProps {
  initialCode?: string;
  language?: string;
  className?: string;
}

export function CodeEditorPreview({
  initialCode = '// Type your TS/JS code here...',
  language = 'typescript',
  className,
}: CodeEditorPreviewProps) {
  const [code, setCode] = useState(initialCode);

  return (
    <div className={cn(styles.editor, className)}>
      <div className={styles.bar}>
        <div className={styles.dots}>
          <span className={cn(styles.dot, styles.red)} />
          <span className={cn(styles.dot, styles.yellow)} />
          <span className={cn(styles.dot, styles.green)} />
        </div>
        <span className={styles.lang}>{language}</span>
      </div>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className={styles.textarea}
        spellCheck={false}
      />
    </div>
  );
}
