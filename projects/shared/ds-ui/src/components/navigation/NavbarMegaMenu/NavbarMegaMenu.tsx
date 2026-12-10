'use client';
import React, { useState } from 'react';
import styles from './NavbarMegaMenu.module.css';

export interface MegaMenuColumn {
  title: string;
  links: string[];
}

export interface NavbarMegaMenuProps {
  label?: string;
  columns?: MegaMenuColumn[];
}

export const NavbarMegaMenu: React.FC<NavbarMegaMenuProps> = ({
  label = 'Steel Solutions ▾',
  columns = [
    { title: 'Flat Products', links: ['Hot Rolled Coils', 'Cold Rolled Sheets', 'Galvanized Steel'] },
    { title: 'Long Products', links: ['TMT Rebars (IS 1786)', 'Wire Rods', 'Structural Beams'] },
    { title: 'Specialty & Plates', links: ['Boiler Quality Plates', 'High Tensile Plates', 'Weather Resistant Steel'] }
  ]
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.wrapper} onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" className={styles.triggerBtn}>
        {label}
      </button>

      {open && (
        <div className={styles.megaPanel}>
          {columns.map((col, idx) => (
            <div key={idx} className={styles.column}>
              <span className={styles.colTitle}>{col.title}</span>
              <ul className={styles.linkList}>
                {col.links.map(l => (
                  <li key={l} className={styles.linkItem}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
