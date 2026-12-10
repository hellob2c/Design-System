'use client';
import React from 'react';
import styles from './CandlestickChart.module.css';

export interface CandleData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
}

export interface CandlestickChartProps {
  candles?: CandleData[];
  title?: string;
}

export const CandlestickChart: React.FC<CandlestickChartProps> = ({
  candles = [
    { time: '10:00', open: 520, high: 540, low: 510, close: 535 },
    { time: '11:00', open: 535, high: 550, low: 525, close: 530 },
    { time: '12:00', open: 530, high: 560, low: 528, close: 555 },
    { time: '13:00', open: 555, high: 565, low: 540, close: 545 },
    { time: '14:00', open: 545, high: 575, low: 542, close: 570 }
  ],
  title = 'Steel Spot Price (₹/MT)'
}) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.title}>{title}</div>
      <div className={styles.candleContainer}>
        {candles.map((c, idx) => {
          const isUp = c.close >= c.open;
          const bodyTop = isUp ? 580 - c.close : 580 - c.open;
          const bodyHeight = Math.max(Math.abs(c.close - c.open), 4);
          const wickTop = 580 - c.high;
          const wickHeight = c.high - c.low;

          return (
            <div key={idx} className={styles.candleCol}>
              <div className={styles.wickArea}>
                <div
                  className={[styles.wick, isUp ? styles.upWick : styles.downWick].join(' ')}
                  style={{ top: `${(wickTop / 100) * 80}px`, height: `${(wickHeight / 100) * 80}px` }}
                />
                <div
                  className={[styles.candleBody, isUp ? styles.upBody : styles.downBody].join(' ')}
                  style={{ top: `${(bodyTop / 100) * 80}px`, height: `${(bodyHeight / 100) * 80}px` }}
                />
              </div>
              <span className={styles.timeLabel}>{c.time}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
