import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './DirectMessageBubble.module.css';

export interface DirectMessageBubbleProps {
  message: string;
  isSender?: boolean;
  time: string;
  className?: string;
}

export function DirectMessageBubble({ message, isSender = true, time, className }: DirectMessageBubbleProps) {
  return (
    <div className={cn(styles.wrap, isSender ? styles.sender : styles.receiver, className)}>
      <div className={styles.bubble}>
        <p className={styles.text}>{message}</p>
        <span className={styles.time}>{time}</span>
      </div>
    </div>
  );
}
