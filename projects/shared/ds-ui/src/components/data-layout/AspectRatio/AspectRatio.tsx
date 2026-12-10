import React, { type ReactNode } from 'react';
import { cn } from '../../../utils/cn';
import styles from './AspectRatio.module.css';

export type Ratio = '16/9' | '4/3' | '1/1' | '21/9';

export interface AspectRatioProps {
  ratio?: Ratio;
  children: ReactNode;
  className?: string;
}

const ratioClasses: Record<Ratio, string> = {
  '16/9': styles.ratio16_9,
  '4/3': styles.ratio4_3,
  '1/1': styles.ratio1_1,
  '21/9': styles.ratio21_9,
};

export function AspectRatio({
  ratio = '16/9',
  children,
  className,
}: AspectRatioProps) {
  return (
    <div className={cn(styles.aspect, ratioClasses[ratio], className)}>
      <div className={styles.content}>{children}</div>
    </div>
  );
}

