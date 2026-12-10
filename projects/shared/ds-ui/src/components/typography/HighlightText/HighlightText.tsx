import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './HighlightText.module.css';

export interface HighlightTextProps {
  text: string;
  highlight: string;
  className?: string;
  markClassName?: string;
}

export function HighlightText({ text, highlight, className, markClassName }: HighlightTextProps) {
  if (!highlight.trim()) {
    return <span className={className}>{text}</span>;
  }

  const regex = new RegExp(`(${highlight.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);

  return (
    <span className={className}>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark key={i} className={cn(styles.mark, markClassName)}>
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
}
