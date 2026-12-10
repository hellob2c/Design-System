'use client';

import React, { useState } from 'react';
import styles from './AutoModerationRuleToggle.module.css';

export interface AutoModRule {
  id: string;
  name: string;
  desc: string;
  enabled: boolean;
}

export interface AutoModerationRuleToggleProps {
  initialRules?: AutoModRule[];
  onChange?: (rules: AutoModRule[]) => void;
  className?: string;
}

export function AutoModerationRuleToggle({
  initialRules = [
    { id: '1', name: 'Anti-Raid Join Throttle', desc: 'Auto-kick accounts if >20 joins happen in 60 seconds', enabled: true },
    { id: '2', name: 'Block External Links for New Members', desc: 'Accounts <7 days old cannot post URLs without approval', enabled: true },
    { id: '3', name: 'Auto-Delete Repeated Emoji Spam', desc: 'Quarantine messages with more than 8 repeated emojis', enabled: false },
    { id: '4', name: 'Filter Unverified Phone Numbers', desc: 'Require SMS verification to post in media channels', enabled: true },
  ],
  onChange,
  className = '',
}: AutoModerationRuleToggleProps) {
  const [rules, setRules] = useState<AutoModRule[]>(initialRules);

  const toggleRule = (id: string) => {
    const next = rules.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r));
    setRules(next);
    onChange?.(next);
  };

  return (
    <div className={`${styles.container} ${className}`}>
      <div className={styles.header}>
        <span className={styles.shieldIcon}>🛡️</span>
        <div>
          <h4 className={styles.title}>Automated Protection Guard</h4>
          <p className={styles.subtitle}>Configure rule engines that react instantly to suspicious activity</p>
        </div>
      </div>

      <div className={styles.rulesList}>
        {rules.map((rule) => (
          <div key={rule.id} className={styles.ruleCard}>
            <div className={styles.ruleText}>
              <span className={styles.ruleName}>{rule.name}</span>
              <span className={styles.ruleDesc}>{rule.desc}</span>
            </div>
            <label className={styles.switch}>
              <input
                type="checkbox"
                checked={rule.enabled}
                onChange={() => toggleRule(rule.id)}
              />
              <span className={styles.slider} />
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
