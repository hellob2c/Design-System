import React from 'react';

export function Toast({ message, tone = 'info' }: { message: string; tone?: 'info' | 'success' | 'danger' }) {
  const border = tone === 'success' ? 'border-l-emerald-500' : tone === 'danger' ? 'border-l-red-500' : 'border-l-sky-500';
  return (
    <div className={`bg-[var(--ds-brand-navy)] text-white px-4 py-3 rounded-lg shadow-lg text-sm border-l-4 ${border}`}>
      {message}
    </div>
  );
}
