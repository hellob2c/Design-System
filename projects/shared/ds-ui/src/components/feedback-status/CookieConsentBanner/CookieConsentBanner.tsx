'use client';
import React, { useState } from 'react';
import styles from './CookieConsentBanner.module.css';

export interface CookieConsentBannerProps {
  onAccept?: () => void;
  onDecline?: () => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  onAccept,
  onDecline
}) => {
  const [closed, setClosed] = useState(false);

  if (closed) return null;

  return (
    <div className={styles.banner}>
      <div className={styles.textCol}>
        <span className={styles.heading}>Cookie & Security Preferences</span>
        <span className={styles.desc}>
          We utilize essential analytics cookies to ensure high availability and monitor industrial telemetry.
        </span>
      </div>
      <div className={styles.btnRow}>
        <button
          type="button"
          className={styles.declineBtn}
          onClick={() => {
            setClosed(true);
            onDecline?.();
          }}
        >
          Essential Only
        </button>
        <button
          type="button"
          className={styles.acceptBtn}
          onClick={() => {
            setClosed(true);
            onAccept?.();
          }}
        >
          Accept All
        </button>
      </div>
    </div>
  );
};
