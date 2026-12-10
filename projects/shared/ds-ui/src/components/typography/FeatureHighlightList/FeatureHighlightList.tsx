import React from 'react';
import styles from './FeatureHighlightList.module.css';

export interface FeatureItem {
  id: string;
  badge: string;
  title: string;
  detail: string;
}

export interface FeatureHighlightListProps {
  features?: FeatureItem[];
}

export const FeatureHighlightList: React.FC<FeatureHighlightListProps> = ({
  features = [
    { id: '1', badge: 'Fast', title: 'Edge Caching', detail: 'Sub-50ms TTFB across 40 worldwide regions.' },
    { id: '2', badge: 'Secure', title: 'End-to-End Encryption', detail: 'Zero-knowledge TLS 1.3 protocol.' },
    { id: '3', badge: 'Smart', title: 'Automated CI/CD', detail: 'Auto deployments on main branch push.' }
  ]
}) => {
  const safeFeatures = Array.isArray(features) ? features : [];
  return (
    <ul className={styles.list}>
      {safeFeatures.map((f, idx) => {
        const itemKey = f && (f.id || f.title) ? `fhl-${f.id || f.title}-${idx}` : `fhl-${idx}`;
        return (
          <li key={itemKey} className={styles.item}>
            {f?.badge && <span className={styles.badge}>{f.badge}</span>}
            <div>
              <span className={styles.title}>{f?.title || `Feature ${idx + 1}`}</span>
              {f?.detail && <span className={styles.detail}>{f.detail}</span>}
            </div>
          </li>
        );
      })}
    </ul>
  );
};
