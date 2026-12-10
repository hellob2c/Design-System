'use client';
import React, { useState, useRef, useEffect } from 'react';
import styles from './MultiSelectDropdown.module.css';

export interface MultiSelectOption {
  label: string;
  value: string;
}

export interface MultiSelectDropdownProps {
  options?: MultiSelectOption[];
  selected?: string[];
  onChange?: (selected: string[]) => void;
  placeholder?: string;
  className?: string;
}

export const MultiSelectDropdown: React.FC<MultiSelectDropdownProps> = ({
  options = [
    { label: 'Hot Rolled Coils', value: 'hrc' },
    { label: 'Cold Rolled Sheets', value: 'crs' },
    { label: 'TMT 550D Rebars', value: 'tmt' },
    { label: 'Wire Rods', value: 'wr' },
    { label: 'Galvanized Steel', value: 'gi' }
  ],
  selected: initialSelected,
  onChange,
  placeholder = 'Select materials...',
  className = ''
}) => {
  const [selected, setSelected] = useState<string[]>(initialSelected || ['hrc', 'tmt']);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleOption = (val: string) => {
    const next = selected.includes(val)
      ? selected.filter(v => v !== val)
      : [...selected, val];
    setSelected(next);
    onChange?.(next);
  };

  const removeTag = (val: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const next = selected.filter(v => v !== val);
    setSelected(next);
    onChange?.(next);
  };

  return (
    <div ref={containerRef} className={[styles.container, className].filter(Boolean).join(' ')}>
      <div className={styles.inputBox} onClick={() => setIsOpen(!isOpen)}>
        <div className={styles.tagList}>
          {selected.length === 0 ? (
            <span className={styles.placeholder}>{placeholder}</span>
          ) : (
            selected.map(val => {
              const opt = options.find(o => o.value === val);
              return (
                <span key={val} className={styles.tag}>
                  {opt?.label || val}
                  <button type="button" className={styles.tagClose} onClick={(e) => removeTag(val, e)}>×</button>
                </span>
              );
            })
          )}
        </div>
        <span className={styles.arrow}>{isOpen ? '▲' : '▼'}</span>
      </div>

      {isOpen && (
        <div className={styles.dropdown}>
          {options.map(opt => {
            const isChecked = selected.includes(opt.value);
            return (
              <div
                key={opt.value}
                className={[styles.optionRow, isChecked && styles.selectedRow].filter(Boolean).join(' ')}
                onClick={() => toggleOption(opt.value)}
              >
                <input type="checkbox" checked={isChecked} readOnly className={styles.checkbox} />
                <span className={styles.optionLabel}>{opt.label}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
