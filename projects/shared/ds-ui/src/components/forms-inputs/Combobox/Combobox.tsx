'use client';
import React, { useState, useRef, useEffect } from 'react';
import styles from './Combobox.module.css';

export interface ComboboxOption {
  label: string;
  value: string;
  category?: string;
}

export interface ComboboxProps {
  options?: ComboboxOption[];
  value?: string;
  onSelect?: (val: string) => void;
  placeholder?: string;
}

export const Combobox: React.FC<ComboboxProps> = ({
  options = [
    { label: 'Angul Central Store (Plant #1)', value: 'angul-1', category: 'Mills' },
    { label: 'Barbil Pellet Plant Bay', value: 'barbil-pellet', category: 'Mills' },
    { label: 'Paradip Port Terminal Yard', value: 'paradip-port', category: 'Logistics' },
    { label: 'Raigarh Heavy Machinery Depot', value: 'raigarh-depot', category: 'Storage' },
    { label: 'Visakhapatnam Dock Warehouse', value: 'vizag-dock', category: 'Logistics' }
  ],
  value: initialValue = '',
  onSelect,
  placeholder = 'Search location or hub...'
}) => {
  const [query, setQuery] = useState(initialValue);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = options.filter(o =>
    o.label.toLowerCase().includes(query.toLowerCase()) ||
    (o.category && o.category.toLowerCase().includes(query.toLowerCase()))
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (opt: ComboboxOption) => {
    setQuery(opt.label);
    setIsOpen(false);
    onSelect?.(opt.value);
  };

  return (
    <div ref={containerRef} className={styles.container}>
      <div className={styles.inputWrapper}>
        <input
          type="text"
          className={styles.input}
          placeholder={placeholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
        />
        <button
          type="button"
          className={styles.clearBtn}
          onClick={() => {
            setQuery('');
            setIsOpen(true);
          }}
        >
          {query ? '×' : '🔍'}
        </button>
      </div>

      {isOpen && (
        <div className={styles.resultsList}>
          {filtered.length === 0 ? (
            <div className={styles.empty}>No matching locations found</div>
          ) : (
            filtered.map(opt => (
              <div
                key={opt.value}
                className={styles.resultItem}
                onClick={() => handleSelect(opt)}
              >
                <span className={styles.label}>{opt.label}</span>
                {opt.category && <span className={styles.catBadge}>{opt.category}</span>}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
