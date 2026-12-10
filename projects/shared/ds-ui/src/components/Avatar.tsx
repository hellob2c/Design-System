'use client';

import React, { useState } from 'react';

export interface AvatarProps {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Avatar({ name, src, size = 'md' }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const dim = size === 'sm' ? 'w-8 h-8 text-xs' : size === 'lg' ? 'w-12 h-12 text-base' : 'w-10 h-10 text-sm';
  const initials = name.trim().split(/\s+/).map((p) => p[0] || '').join('').slice(0, 2).toUpperCase() || 'DS';
  return (
    <div className={`${dim} rounded-full overflow-hidden inline-flex items-center justify-center font-bold bg-emerald-50 text-[var(--ds-brand-primary)] border border-emerald-200`}>
      {src && !failed ? <img src={src} alt={name} className="w-full h-full object-cover" onError={() => setFailed(true)} /> : <span>{initials}</span>}
    </div>
  );
}
