'use client';
import React, { useRef, useState } from 'react';
import styles from './SignaturePad.module.css';

export interface SignaturePadProps {
  label?: string;
  onSave?: (dataUrl: string) => void;
}

export const SignaturePad: React.FC<SignaturePadProps> = ({
  label = 'Authorized Sign-off',
  onSave
}) => {
  const [isSigned, setIsSigned] = useState(false);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.label}>{label}</span>
        <button
          type="button"
          className={styles.clearBtn}
          onClick={() => setIsSigned(false)}
        >
          Clear
        </button>
      </div>
      <div
        className={styles.canvasMock}
        onClick={() => setIsSigned(true)}
      >
        {isSigned ? (
          <svg className={styles.sigSvg} viewBox="0 0 200 60">
            <path
              d="M 20,40 Q 60,10 90,35 T 150,20 Q 170,15 185,38"
              fill="none"
              stroke="#0f172a"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        ) : (
          <span className={styles.hint}>Click here to draw signature</span>
        )}
      </div>
      <div className={styles.footer}>
        <span className={styles.disclaimer}>Digitally captured via Antigravity</span>
        <button
          type="button"
          className={styles.saveBtn}
          disabled={!isSigned}
          onClick={() => onSave?.('signature-token')}
        >
          Confirm Signature
        </button>
      </div>
    </div>
  );
};
