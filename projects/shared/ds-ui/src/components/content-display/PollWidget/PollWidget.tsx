'use client';

import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './PollWidget.module.css';

export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface PollWidgetProps {
  question: string;
  options: PollOption[];
  onVote?: (optionId: string) => void;
  className?: string;
}

export function PollWidget({
  question,
  options = [],
  onVote,
  className,
}: PollWidgetProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const totalVotes = options.reduce((sum, o) => sum + o.votes, 0) + (selectedId ? 1 : 0);

  const handleVote = (id: string) => {
    if (selectedId) return;
    setSelectedId(id);
    onVote?.(id);
  };

  return (
    <div className={cn(styles.card, className)}>
      <h4 className={styles.title}>{question}</h4>
      <div className={styles.options}>
        {options.map((opt) => {
          const currentVotes = opt.votes + (selectedId === opt.id ? 1 : 0);
          const percent = Math.round((currentVotes / totalVotes) * 100);

          return (
            <div
              key={opt.id}
              className={cn(styles.option, selectedId === opt.id && styles.optionSelected)}
              onClick={() => handleVote(opt.id)}
            >
              {selectedId && <div className={styles.bgBar} style={{ width: `${percent}%` }} />}
              <div className={styles.optionText}>
                <span>{opt.text}</span>
                {selectedId && <span>{percent}%</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
