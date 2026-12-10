'use client';
import React, { useState } from 'react';
import styles from './TourGuide.module.css';

export interface TourStep {
  title: string;
  content: string;
  target: string;
}

export interface TourGuideProps {
  steps?: TourStep[];
}

export const TourGuide: React.FC<TourGuideProps> = ({
  steps = [
    { title: 'Step 1: Real-time Telemetry', content: 'Inspect hot mill line speed and cooling temperatures.', target: 'Telemetry' },
    { title: 'Step 2: Dispatch Approval', content: 'Review and sign gate pass manifests before truck release.', target: 'Dispatch' },
    { title: 'Step 3: Quality Compliance', content: 'Generate instant ISO/IS test certificates.', target: 'Compliance' }
  ]
}) => {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent(c => Math.min(c + 1, steps.length - 1));
  const prev = () => setCurrent(c => Math.max(c - 1, 0));

  return (
    <div className={styles.tourCard}>
      <div className={styles.beaconRow}>
        <span className={styles.beacon} />
        <span className={styles.stepCount}>Step {current + 1} of {steps.length}</span>
      </div>
      <h4 className={styles.title}>{steps[current].title}</h4>
      <p className={styles.content}>{steps[current].content}</p>
      <div className={styles.controls}>
        <button type="button" className={styles.btnSecondary} onClick={prev} disabled={current === 0}>
          Back
        </button>
        <button type="button" className={styles.btnPrimary} onClick={next}>
          {current === steps.length - 1 ? 'Finish Tour' : 'Next'}
        </button>
      </div>
    </div>
  );
};
