'use client';
import React, { useState } from 'react';
import styles from './FilterBuilder.module.css';

export interface FilterCondition {
  field: string;
  operator: string;
  val: string;
}

export interface FilterBuilderProps {
  onApply?: (conditions: FilterCondition[]) => void;
}

export const FilterBuilder: React.FC<FilterBuilderProps> = ({ onApply }) => {
  const [conditions, setConditions] = useState<FilterCondition[]>([
    { field: 'Grade', operator: 'equals', val: 'IS 2062' },
    { field: 'Yield Tonnage', operator: '>=', val: '40 MT' }
  ]);

  const addCondition = () => {
    setConditions([...conditions, { field: 'Status', operator: 'equals', val: 'Ready' }]);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span className={styles.title}>Filter Query Rules</span>
        <button type="button" className={styles.addBtn} onClick={addCondition}>+ Add Rule</button>
      </div>
      <div className={styles.conditionsList}>
        {conditions.map((c, i) => (
          <div key={i} className={styles.ruleRow}>
            <span className={styles.field}>{c.field}</span>
            <span className={styles.op}>{c.operator}</span>
            <span className={styles.val}>{c.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
