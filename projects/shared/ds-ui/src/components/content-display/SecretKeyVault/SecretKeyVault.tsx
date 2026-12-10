'use client';

import React, { useState } from 'react';
import styles from './SecretKeyVault.module.css';

export interface SecretKeyVaultProps {
  tokens?: { name: string; prefix: string; env: string }[];
}

export function SecretKeyVault({
  tokens = [
    { name: 'Stripe Secret Key', prefix: 'sk_live_51M89', env: 'Production' },
    { name: 'Anthropic Claude Key', prefix: 'sk-ant-api03', env: 'Edge AI' },
    { name: 'Supabase Service Role', prefix: 'eyJhbGciOi', env: 'Backend' }
  ]
}: SecretKeyVaultProps) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const toggle = (name: string) => {
    setRevealed(prev => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div className={styles.vault}>
      <div className={styles.header}>
        <span className={styles.title}>Credential Vault</span>
        <span className={styles.badge}>AES-256 GCM</span>
      </div>
      <div className={styles.list}>
        {tokens.map((t) => (
          <div key={t.name} className={styles.item}>
            <div>
              <div className={styles.name}>{t.name} <span className={styles.envTag}>{t.env}</span></div>
              <div className={styles.secret}>
                {revealed[t.name] ? `${t.prefix}_ACTIVE_TOKEN_SECURE` : `${t.prefix}••••••••••••••••`}
              </div>
            </div>
            <button className={styles.toggleBtn} onClick={() => toggle(t.name)}>
              {revealed[t.name] ? 'Hide' : 'Reveal'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
