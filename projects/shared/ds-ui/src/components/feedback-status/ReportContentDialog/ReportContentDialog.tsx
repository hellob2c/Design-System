'use client';

import React, { useState } from 'react';
import styles from './ReportContentDialog.module.css';

export interface ReportOption {
  id: string;
  label: string;
  description: string;
}

export interface ReportContentDialogProps {
  targetTitle?: string;
  options?: ReportOption[];
  onSubmit?: (reasonId: string, details: string) => void;
  onCancel?: () => void;
  className?: string;
}

export function ReportContentDialog({
  targetTitle = 'Post by @CryptoSpam99',
  options = [
    { id: 'spam', label: 'Spam or Scam', description: 'Malicious links, cryptocurrency fraud, commercial unsolicited ads' },
    { id: 'harassment', label: 'Harassment or Bullying', description: 'Targeting individuals with toxic or threatening comments' },
    { id: 'hate', label: 'Hate Speech', description: 'Attacking protected groups or promoting discrimination' },
    { id: 'misinfo', label: 'Misinformation', description: 'Harmful falsified health, civic, or financial claims' },
  ],
  onSubmit,
  onCancel,
  className = '',
}: ReportContentDialogProps) {
  const [selectedId, setSelectedId] = useState<string>(options[0]?.id || '');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    onSubmit?.(selectedId, details);
  };

  if (submitted) {
    return (
      <div className={`${styles.dialog} ${styles.submittedDialog} ${className}`}>
        <span className={styles.successIcon}>🛡️</span>
        <h4 className={styles.successTitle}>Report Submitted</h4>
        <p className={styles.successText}>Thank you for helping keep our community safe. Our moderation team will review this shortly.</p>
        <button className={styles.doneBtn} onClick={() => setSubmitted(false)}>Done</button>
      </div>
    );
  }

  return (
    <form className={`${styles.dialog} ${className}`} onSubmit={handleSubmit}>
      <div className={styles.header}>
        <h3 className={styles.title}>Report Content</h3>
        <span className={styles.target}>{targetTitle}</span>
      </div>

      <div className={styles.optionsList}>
        {options.map((opt) => (
          <label
            key={opt.id}
            className={`${styles.optionItem} ${selectedId === opt.id ? styles.optionSelected : ''}`}
          >
            <input
              type="radio"
              name="reportReason"
              value={opt.id}
              checked={selectedId === opt.id}
              onChange={() => setSelectedId(opt.id)}
              className={styles.radioInput}
            />
            <div className={styles.optContent}>
              <span className={styles.optLabel}>{opt.label}</span>
              <span className={styles.optDesc}>{opt.description}</span>
            </div>
          </label>
        ))}
      </div>

      <textarea
        className={styles.textarea}
        placeholder="Optional additional context for moderators..."
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        rows={2}
      />

      <div className={styles.btnRow}>
        {onCancel && (
          <button type="button" className={styles.cancelBtn} onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className={styles.submitBtn}>
          Submit Report
        </button>
      </div>
    </form>
  );
}
