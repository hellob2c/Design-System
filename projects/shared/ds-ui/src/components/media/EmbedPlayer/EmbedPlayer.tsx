import React from 'react';
import { cn } from '../../../utils/cn';
import styles from './EmbedPlayer.module.css';

export interface EmbedPlayerProps {
  embedUrl: string;
  title?: string;
  className?: string;
}

export function EmbedPlayer({ embedUrl, title = 'Embedded Media', className }: EmbedPlayerProps) {
  return (
    <div className={cn(styles.player, className)}>
      <iframe
        src={embedUrl}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className={styles.iframe}
      />
    </div>
  );
}
