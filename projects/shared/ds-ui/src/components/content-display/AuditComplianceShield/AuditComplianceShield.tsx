import React from 'react';
import styles from './AuditComplianceShield.module.css';

export interface AuditComplianceShieldProps {
  frameworks?: { name: string; status: 'compliant' | 'pending' | 'review' }[];
}

export function AuditComplianceShield({
  frameworks = [
    { name: 'SOC 2 Type II', status: 'compliant' },
    { name: 'HIPAA Security', status: 'compliant' },
    { name: 'GDPR / CCPA', status: 'compliant' },
    { name: 'ISO 27001', status: 'review' }
  ]
}: AuditComplianceShieldProps) {
  return (
    <div className={styles.shieldBox}>
      <div className={styles.top}>
        <span className={styles.title}>🛡️ Security & Compliance Posture</span>
        <span className={styles.score}>98.5% Passing</span>
      </div>
      <div className={styles.badges}>
        {frameworks.map((f) => (
          <div key={f.name} className={styles.badge}>
            <span className={f.status === 'compliant' ? styles.dotGreen : styles.dotYellow} />
            <span>{f.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
