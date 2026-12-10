import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './CommentBubble.module.css';

export interface CommentBubbleProps {
  author: string;
  text: string;
  time: string;
  className?: string;
}

export function CommentBubble({ author, text, time, className }: CommentBubbleProps) {
  return (
    <div className={cn(styles.bubble, className)}>
      <div className={styles.head}>
        <strong className={styles.author}>{author}</strong>
        <span className={styles.time}>{time}</span>
      </div>
      <p className={styles.text}>{text}</p>
    </div>
  );
}
