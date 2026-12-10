'use client';

import React, { useState } from 'react';
import styles from './DeploymentRollbackDialog.module.css';

export interface DeploymentRollbackDialogProps {
  currentSha?: string;
  previousSha?: string;
}

export function DeploymentRollbackDialog({
  currentSha = 'b7e2890',
  previousSha = 'a41f92c'
}: DeploymentRollbackDialogProps) {
  const [rolled, setRolled] = useState(false);

  return (
    <div className={styles.card}>
      <div className={styles.title}>Revert Deployment</div>
      <p className={styles.desc}>
        Initiate instant traffic shift away from faulty release <code>{currentSha}</code> back to stable build <code>{previousSha}</code>.
      </p>
      <div className={styles.btnRow}>
        <button className={styles.btnRevert} onClick={() => setRolled(true)}>
          {rolled ? '✓ Rollback Complete' : 'Trigger Rollback'}
        </button>
      </div>
    </div>
  );
}
