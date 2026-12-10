'use client';

import React, { useState } from 'react';
import styles from './PromptTemplateBuilder.module.css';

export interface PromptTemplateBuilderProps {
  initialPrompt?: string;
  variables?: string[];
}

export function PromptTemplateBuilder({
  initialPrompt = 'You are a senior analyst. Analyze the following data for {clientName} regarding {fiscalYear}:',
  variables = ['clientName', 'fiscalYear', 'quarter', 'currency']
}: PromptTemplateBuilderProps) {
  const [prompt, setPrompt] = useState(initialPrompt);

  const insertTag = (v: string) => {
    setPrompt(prev => prev + ` {${v}} `);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.title}>LLM System Prompt Studio</span>
        <span className={styles.badge}>GPT-4o / Claude 3.5</span>
      </div>
      <div className={styles.tagsRow}>
        <span className={styles.tagLabel}>Insert dynamic slot:</span>
        {variables.map((v) => (
          <button key={v} className={styles.tagBtn} onClick={() => insertTag(v)}>
            +{`{${v}}`}
          </button>
        ))}
      </div>
      <textarea
        className={styles.textarea}
        rows={3}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
    </div>
  );
}
