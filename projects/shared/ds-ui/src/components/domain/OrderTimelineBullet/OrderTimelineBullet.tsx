import React from 'react';
import styles from './OrderTimelineBullet.module.css';

export interface OrderTimelineItem {
  id: string;
  title: string;
  time: string;
  status: 'done' | 'active' | 'pending';
  desc?: string;
}

export interface OrderTimelineBulletProps {
  steps?: OrderTimelineItem[];
}

export const OrderTimelineBullet: React.FC<OrderTimelineBulletProps> = ({
  steps = [
    { id: '1', title: 'Order Confirmed', time: '10:30 AM', status: 'done', desc: 'Payment received via UPI' },
    { id: '2', title: 'Shipped from Hub', time: '02:15 PM', status: 'active', desc: 'Carrier: BlueDart Express' },
    { id: '3', title: 'Out for Delivery', time: 'Pending', status: 'pending', desc: 'Estimated delivery by 7 PM' },
  ]
}) => {
  return (
    <div className={styles.container}>
      {steps.map((st, i) => (
        <div key={st.id} className={styles.stepRow}>
          <div className={styles.bulletCol}>
            <span className={[styles.bullet, styles[st.status]].filter(Boolean).join(' ')} />
            {i < steps.length - 1 && <span className={styles.connector} />}
          </div>
          <div className={styles.contentCol}>
            <div className={styles.header}>
              <span className={styles.title}>{st.title}</span>
              <span className={styles.time}>{st.time}</span>
            </div>
            {st.desc && <p className={styles.desc}>{st.desc}</p>}
          </div>
        </div>
      ))}
    </div>
  );
};
