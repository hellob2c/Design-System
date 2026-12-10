'use client';

import React, { useState } from 'react';
import { cn } from '../../../utils/cn';
import styles from './TreeView.module.css';

export interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
}

export interface TreeViewProps {
  data: TreeNode[];
  onSelectNode?: (node: TreeNode) => void;
  className?: string;
}

function TreeItem({ node, onSelect }: { node: TreeNode; onSelect?: (node: TreeNode) => void }) {
  const [isOpen, setIsOpen] = useState(true);
  const hasChildren = Boolean(node.children && node.children.length > 0);

  return (
    <li>
      <div
        className={styles.node}
        onClick={() => {
          if (hasChildren) setIsOpen(!isOpen);
          onSelect?.(node);
        }}
      >
        {hasChildren ? (
          <span className={cn(styles.toggleIcon, isOpen && styles.toggleOpen)}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </span>
        ) : (
          <span style={{ width: 14 }} />
        )}
        <span className={styles.label}>
          {hasChildren ? '📁' : '📄'} {node.label}
        </span>
      </div>
      {hasChildren && isOpen && (
        <ul className={styles.tree}>
          {node.children!.map((child) => (
            <TreeItem key={child.id} node={child} onSelect={onSelect} />
          ))}
        </ul>
      )}
    </li>
  );
}

export function TreeView({ data, onSelectNode, className }: TreeViewProps) {
  return (
    <ul className={cn(styles.tree, styles.root, className)}>
      {data.map((item) => (
        <TreeItem key={item.id} node={item} onSelect={onSelectNode} />
      ))}
    </ul>
  );
}
