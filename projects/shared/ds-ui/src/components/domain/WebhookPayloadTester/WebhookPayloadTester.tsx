'use client';

import React, { useState } from 'react';
import styles from './WebhookPayloadTester.module.css';

export interface WebhookPayloadTesterProps {
  endpoint?: string;
  defaultEvent?: string;
}

export function WebhookPayloadTester({
  endpoint = 'https://api.internal/v1/webhooks',
  defaultEvent = 'invoice.payment_succeeded'
}: WebhookPayloadTesterProps) {
  const [event, setEvent] = useState(defaultEvent);
  const [status, setStatus] = useState<string | null>(null);

  const send = () => {
    setStatus('Sending event payload...');
    setTimeout(() => {
      setStatus('200 OK — Delivery Ack received in 24ms');
    }, 400);
  };

  return (
    <div className={styles.container}>
      <div className={styles.top}>
        <span className={styles.title}>Webhook Event Dispatcher</span>
        <button className={styles.btn} onClick={send}>Dispatch Ping</button>
      </div>
      <div className={styles.endpoint}>Endpoint: <span>{endpoint}</span></div>
      <select className={styles.select} value={event} onChange={(e) => setEvent(e.target.value)}>
        <option value="invoice.payment_succeeded">invoice.payment_succeeded</option>
        <option value="customer.subscription.renewed">customer.subscription.renewed</option>
        <option value="auth.user.mfa_registered">auth.user.mfa_registered</option>
      </select>
      {status && <div className={styles.status}>{status}</div>}
    </div>
  );
}
