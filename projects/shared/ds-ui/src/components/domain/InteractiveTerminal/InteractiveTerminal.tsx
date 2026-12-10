'use client';

import React, { useState } from 'react';
import styles from './InteractiveTerminal.module.css';

export interface InteractiveTerminalProps {
  initialLogs?: string[];
  prompt?: string;
}

export function InteractiveTerminal({
  initialLogs = ['System initialized v4.2.0', 'Connected to edge node us-east-1', 'Type "help" for commands'],
  prompt = 'admin@sys:~$'
}: InteractiveTerminalProps) {
  const [logs, setLogs] = useState<string[]>(initialLogs);
  const [cmd, setCmd] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && cmd.trim()) {
      const input = cmd.trim();
      const next = [...logs, `${prompt} ${input}`];
      if (input === 'help') {
        next.push('Available commands: status, deploy, ping, clear, env');
      } else if (input === 'status') {
        next.push('✓ All 24 worker microservices operational. CPU: 18%, Mem: 4.2GB / 16GB');
      } else if (input === 'ping') {
        next.push('64 bytes from edge-gw: icmp_seq=1 ttl=58 time=11.4 ms');
      } else if (input === 'clear') {
        setLogs([]);
        setCmd('');
        return;
      } else {
        next.push(`Command "${input}" executed successfully (exit code 0)`);
      }
      setLogs(next);
      setCmd('');
    }
  };

  return (
    <div className={styles.terminalContainer}>
      <div className={styles.header}>
        <div className={styles.dots}>
          <span className={styles.dotRed} />
          <span className={styles.dotYellow} />
          <span className={styles.dotGreen} />
        </div>
        <span className={styles.title}>bash - zsh interactive shell</span>
      </div>
      <div className={styles.body}>
        {logs.map((log, i) => (
          <div key={i} className={styles.logLine}>{log}</div>
        ))}
      </div>
      <div className={styles.inputRow}>
        <span className={styles.prompt}>{prompt}</span>
        <input
          type="text"
          className={styles.input}
          value={cmd}
          onChange={(e) => setCmd(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type 'help' or 'status'..."
        />
      </div>
    </div>
  );
}
