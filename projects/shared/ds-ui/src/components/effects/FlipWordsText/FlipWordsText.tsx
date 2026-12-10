'use client';

import React, { useState, useEffect } from 'react';
import styles from './FlipWordsText.module.css';

export interface FlipWordsTextProps {
  words?: string[];
  prefix?: string;
  interval?: number;
  className?: string;
}

export function FlipWordsText({
  words = ['performant', 'reliable', 'intelligent', 'scalable'],
  prefix = 'Build apps that are',
  interval = 2500,
  className = ''
}: FlipWordsTextProps) {
  const [index, setIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsFlipping(true);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % words.length);
        setIsFlipping(false);
      }, 300);
    }, interval);
    return () => clearInterval(timer);
  }, [words, interval]);

  return (
    <div className={`${styles.container} ${className}`}>
      <span className={styles.prefix}>{prefix}</span>
      <span className={`${styles.wordWrap} ${isFlipping ? styles.flipOut : styles.flipIn}`}>
        {words[index]}
      </span>
    </div>
  );
}
