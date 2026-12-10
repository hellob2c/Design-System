import React from 'react';
import styles from './DrawerBottomSheetMobile.module.css';

export function DrawerBottomSheetMobile() {
  return (
    <div className={styles.sheet}>
      <div className={styles.handle} />
      <div className={styles.title}>Mobile Sheet Options</div>
      <div className={styles.actions}>
        <button className={styles.btn}>Share Link</button>
        <button className={styles.btn}>Save to Workspace</button>
      </div>
    </div>
  );
}
