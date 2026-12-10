'use client';
import React from 'react';
import styles from './CommentThreadFeed.module.css';

export interface CommentThreadFeedProps {
  comments?: { id: string; author: string; text: string; time: string }[];
}

export const CommentThreadFeed: React.FC<CommentThreadFeedProps> = ({
  comments = [
    { id: '1', author: 'Manish Dubey', text: 'Confirmed ultrasonic surface inspection grade A.', time: '10m ago' },
    { id: '2', author: 'Jai Sharma', text: 'Gate release approved for dispatch trailer OD-19.', time: '2m ago' }
  ]
}) => {
  return (
    <div className={styles.wrapper}>
      {comments.map(c => (
        <div key={c.id} className={styles.commentItem}>
          <div className={styles.header}>
            <span className={styles.author}>{c.author}</span>
            <span className={styles.time}>{c.time}</span>
          </div>
          <p className={styles.text}>{c.text}</p>
        </div>
      ))}
    </div>
  );
};
