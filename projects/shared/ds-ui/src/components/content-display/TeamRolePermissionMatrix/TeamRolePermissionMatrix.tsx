import React from 'react';
import styles from './TeamRolePermissionMatrix.module.css';

export function TeamRolePermissionMatrix() {
  return (
    <div className={styles.box}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Role</th>
            <th>Read</th>
            <th>Deploy</th>
            <th>Admin</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Viewer</td><td>✓</td><td>✕</td><td>✕</td></tr>
          <tr><td>Engineer</td><td>✓</td><td>✓</td><td>✕</td></tr>
          <tr><td>Owner</td><td>✓</td><td>✓</td><td>✓</td></tr>
        </tbody>
      </table>
    </div>
  );
}
