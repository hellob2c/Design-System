import React from 'react';
import styles from './AiChatStreamingBubble.module.css';

export interface AiChatStreamingBubbleProps {
  modelName?: string;
  text?: string;
  isStreaming?: boolean;
}

export function AiChatStreamingBubble({
  modelName = 'Claude 3.5 Sonnet',
  text = 'Based on the AST tree parsed from your codebase, the performance bottleneck stems from unmemoized map iterations inside UiShowcaseView.',
  isStreaming = true
}: AiChatStreamingBubbleProps) {
  return (
    <div className={styles.bubble}>
      <div className={styles.header}>
        <span className={styles.avatar}>✨</span>
        <span className={styles.model}>{modelName}</span>
      </div>
      <div className={styles.content}>
        {text}
        {isStreaming && <span className={styles.cursor} />}
      </div>
    </div>
  );
}
