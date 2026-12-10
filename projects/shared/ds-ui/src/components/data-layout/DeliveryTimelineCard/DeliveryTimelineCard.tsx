import React from 'react';
import styles from './DeliveryTimelineCard.module.css';

export interface DeliveryTimelineCardProps {
  trackingId?: string;
  carrier?: string;
  eta?: string;
  status?: string;
}

export const DeliveryTimelineCard: React.FC<DeliveryTimelineCardProps> = ({
  trackingId = 'TRK-98320491',
  carrier = 'FedEx Ground',
  eta = 'Tomorrow, by 5:00 PM',
  status = 'In Transit'
}) => {
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <div>
          <span className={styles.carrier}>{carrier}</span>
          <span className={styles.tracking}>{trackingId}</span>
        </div>
        <span className={styles.statusBadge}>{status}</span>
      </div>
      <div className={styles.progressBar}>
        <div className={styles.progressFill} />
      </div>
      <div className={styles.bottom}>
        <span className={styles.etaLabel}>Estimated Arrival</span>
        <span className={styles.etaTime}>{eta}</span>
      </div>
    </div>
  );
};
