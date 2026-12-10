'use client';

import React, { useState } from 'react';
import styles from './AgentStepOrchestrator.module.css';

export interface AgentStepOrchestratorProps {
  className?: string;
}

export function AgentStepOrchestrator({ className = '' }: AgentStepOrchestratorProps) {
  const [activeStep, setActiveStep] = useState(2);

  const steps = [
    { title: 'Goal Ingestion & Planning', tool: 'generate_plan', status: 'done', ms: '180ms' },
    { title: 'Vector Knowledge Retrieval', tool: 'hybrid_search_mcp', status: 'done', ms: '310ms' },
    { title: 'Multi-Perspective Code Review', tool: 'analyze_ast_diff', status: 'running', ms: '450ms' },
    { title: 'Self-Reflection Verification', tool: 'run_eval_assertions', status: 'pending', ms: '—' },
  ];

  return (
    <div className={`${styles.box} ${className}`}>
      <div className={styles.header}>
        <span className={styles.title}>Autonomous Agent Trajectory</span>
        <span className={styles.liveIndicator}>● Turn 3/4 Active</span>
      </div>
      <div className={styles.stepList}>
        {steps.map((st, i) => (
          <div key={st.title} className={`${styles.stepRow} ${i === activeStep ? styles.activeRow : ''}`}>
            <div className={styles.indexCol}>
              <span className={st.status === 'done' ? styles.badgeDone : st.status === 'running' ? styles.badgeRun : styles.badgeWait}>
                {st.status === 'done' ? '✓' : st.status === 'running' ? '⏳' : i + 1}
              </span>
            </div>
            <div className={styles.infoCol}>
              <div className={styles.stTitle}>{st.title}</div>
              <div className={styles.stTool}>Tool: <code>{st.tool}()</code></div>
            </div>
            <div className={styles.msCol}>{st.ms}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
