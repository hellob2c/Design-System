'use client';

import React, { useState } from 'react';
import styles from './AiPromptOptimizer.module.css';

export interface AiPromptOptimizerProps {
  initialPrompt?: string;
  onOptimize?: (optimizedPrompt: string) => void;
  className?: string;
}

export function AiPromptOptimizer({
  initialPrompt = 'Write a cold email to potential B2B customers about our enterprise SaaS product.',
  onOptimize,
  className = ''
}: AiPromptOptimizerProps) {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [analyzing, setAnalyzing] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState<string | null>(null);

  // Compute dynamic scores based on heuristics
  const wordCount = prompt.trim() ? prompt.trim().split(/\s+/).length : 0;
  const hasPersona = /you are|act as|as a/i.test(prompt);
  const hasFormat = /format|bullet|markdown|json|table|list/i.test(prompt);
  const hasConstraint = /limit|under|less than|only|must/i.test(prompt);

  const clarityScore = Math.min(100, Math.max(30, wordCount * 3 + (hasConstraint ? 20 : 0)));
  const specificityScore = Math.min(100, (hasPersona ? 35 : 10) + (hasFormat ? 35 : 10) + (wordCount > 15 ? 30 : 10));
  const overallScore = Math.round((clarityScore + specificityScore) / 2);

  const applyOptimization = () => {
    setAnalyzing(true);
    setTimeout(() => {
      const enhanced = `Act as an expert B2B copywriter. Write a high-converting, 3-paragraph cold outbound email introducing our enterprise SaaS platform to VP-level executives. Highlight a 35% reduction in cloud latency. Format with a clear CTA and under 150 words.`;
      setPrompt(enhanced);
      setAnalyzing(false);
      onOptimize?.(enhanced);
    }, 450);
  };

  const insertToken = (token: string) => {
    setPrompt(prev => prev.trim() + ` ${token}`);
  };

  return (
    <div className={`${styles.container} ${className}`}>
      <div className={styles.header}>
        <div className={styles.titleWrap}>
          <span className={styles.sparkleIcon}>⚡</span>
          <div>
            <h4 className={styles.title}>AI Prompt Optimizer</h4>
            <p className={styles.subtitle}>Real-time heuristic evaluation & prompt engineering</p>
          </div>
        </div>
        <div className={styles.scorePill}>
          <span className={styles.scoreVal}>{overallScore}</span>
          <span className={styles.scoreLabel}>/100 Quality</span>
        </div>
      </div>

      <div className={styles.editorWrap}>
        <textarea
          className={styles.textarea}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={3}
          placeholder="Type your system or user prompt..."
        />
      </div>

      <div className={styles.metricsRow}>
        <div className={styles.metricItem}>
          <span className={styles.metricName}>Clarity</span>
          <div className={styles.meterTrack}>
            <div className={styles.meterFill} style={{ width: `${clarityScore}%`, backgroundColor: clarityScore > 70 ? '#10b981' : '#f59e0b' }} />
          </div>
          <span className={styles.metricValue}>{clarityScore}%</span>
        </div>
        <div className={styles.metricItem}>
          <span className={styles.metricName}>Specificity</span>
          <div className={styles.meterTrack}>
            <div className={styles.meterFill} style={{ width: `${specificityScore}%`, backgroundColor: specificityScore > 70 ? '#3b82f6' : '#8b5cf6' }} />
          </div>
          <span className={styles.metricValue}>{specificityScore}%</span>
        </div>
      </div>

      <div className={styles.actionsBar}>
        <div className={styles.tagsGroup}>
          <button type="button" className={styles.quickTag} onClick={() => insertToken('[Add persona: Act as CTO]')}>+ Persona</button>
          <button type="button" className={styles.quickTag} onClick={() => insertToken('[Format: Markdown Table]')}>+ Format</button>
          <button type="button" className={styles.quickTag} onClick={() => insertToken('[Limit: 200 words]')}>+ Constraint</button>
        </div>
        <button
          type="button"
          className={styles.enhanceBtn}
          onClick={applyOptimization}
          disabled={analyzing}
        >
          {analyzing ? 'Enhancing...' : '✦ 1-Click Optimize'}
        </button>
      </div>
    </div>
  );
}
