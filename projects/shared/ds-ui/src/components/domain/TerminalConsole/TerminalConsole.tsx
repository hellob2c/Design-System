'use client';
import React, { useState } from 'react';
import styles from './TerminalConsole.module.css';

export interface TerminalConsoleProps {
  initialCommand?: string;
}

export const TerminalConsole: React.FC<TerminalConsoleProps> = ({
  initialCommand = 'jindal-cli query --plant angul'
}) => {
  const [cmd, setCmd] = useState(initialCommand);

  return (
    <div className={styles.wrapper}>
      <div className={styles.terminal}>
        <div className={styles.history}>
          <span>$ status --furnace</span>
          <span className={styles.output}>All 4 Blast Furnaces Operating (Normal)</span>
        </div>
        <div className={styles.promptRow}>
          <span className={styles.prompt}>$</span>
          <input
            type="text"
            className={styles.input}
            value={cmd}
            onChange={(e) => setCmd(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};
