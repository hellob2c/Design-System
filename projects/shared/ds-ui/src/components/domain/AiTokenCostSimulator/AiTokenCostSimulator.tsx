'use client';

import React, { useState } from 'react';
import styles from './AiTokenCostSimulator.module.css';

export interface AiTokenCostSimulatorProps {
  initialPromptTokens?: number;
  initialCompletionTokens?: number;
  className?: string;
}

const MODELS = [
  { id: 'gpt-4o', name: 'GPT-4o', promptCostPerM: 2.50, completionCostPerM: 10.00, speed: 'Fast' },
  { id: 'claude-sonnet', name: 'Claude 3.5 Sonnet', promptCostPerM: 3.00, completionCostPerM: 15.00, speed: 'Very Fast' },
  { id: 'gemini-flash', name: 'Gemini 1.5 Flash', promptCostPerM: 0.35, completionCostPerM: 1.05, speed: 'Ultra Fast' },
];

export function AiTokenCostSimulator({
  initialPromptTokens = 120000,
  initialCompletionTokens = 45000,
  className = ''
}: AiTokenCostSimulatorProps) {
  const [promptTokens, setPromptTokens] = useState(initialPromptTokens);
  const [completionTokens, setCompletionTokens] = useState(initialCompletionTokens);

  return (
    <div className={`${styles.container} ${className}`}>
      <div className={styles.header}>
        <div>
          <h4 className={styles.title}>LLM Token Cost Matrix</h4>
          <p className={styles.subtitle}>Forecast inferencing budget across tier models</p>
        </div>
        <span className={styles.batchBadge}>Volume Model</span>
      </div>

      <div className={styles.sliderRow}>
        <div className={styles.sliderGroup}>
          <div className={styles.sliderLabel}>
            <span>Prompt (Input) Tokens:</span>
            <strong>{(promptTokens / 1000).toFixed(0)}k</strong>
          </div>
          <input
            type="range"
            min={10000}
            max={1000000}
            step={10000}
            value={promptTokens}
            onChange={(e) => setPromptTokens(Number(e.target.value))}
            className={styles.slider}
          />
        </div>

        <div className={styles.sliderGroup}>
          <div className={styles.sliderLabel}>
            <span>Completion (Output):</span>
            <strong>{(completionTokens / 1000).toFixed(0)}k</strong>
          </div>
          <input
            type="range"
            min={5000}
            max={500000}
            step={5000}
            value={completionTokens}
            onChange={(e) => setCompletionTokens(Number(e.target.value))}
            className={styles.slider}
          />
        </div>
      </div>

      <div className={styles.tableWrap}>
        {MODELS.map((m) => {
          const cost = ((promptTokens / 1_000_000) * m.promptCostPerM) + ((completionTokens / 1_000_000) * m.completionCostPerM);
          return (
            <div key={m.id} className={styles.modelRow}>
              <div className={styles.modelMeta}>
                <span className={styles.modelName}>{m.name}</span>
                <span className={styles.modelSpeed}>{m.speed}</span>
              </div>
              <div className={styles.costWrap}>
                <span className={styles.costVal}>${cost.toFixed(2)}</span>
                <span className={styles.perRun}>/batch run</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
