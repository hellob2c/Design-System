'use client';

import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './FeedbackWidget.module.css';

export interface FeedbackWidgetProps {
  question?: string;
  onFeedback?: (helpful: boolean) => void;
  className?: string;
}

export function FeedbackWidget({
  question = 'Was this technical specification helpful?',
  onFeedback,
  className,
}: FeedbackWidgetProps) {
  const [submitted, setSubmitted] = useState<boolean | null>(null);

  const handleSelect = (helpful: boolean) => {
    setSubmitted(helpful);
    onFeedback?.(helpful);
  };

  return (
    <div className={cn(styles.card, className)}>
      <p className={styles.question}>{question}</p>
      {submitted !== null ? (
        <span className={styles.thankYou}>✓ Thank you for your feedback!</span>
      ) : (
        <div className={styles.buttons}>
          <button
            type="button"
            className={styles.btn}
            onClick={() => handleSelect(true)}
          >
            👍 Yes
          </button>
          <button
            type="button"
            className={styles.btn}
            onClick={() => handleSelect(false)}
          >
            👎 No
          </button>
        </div>
      )}
    </div>
  );
}

