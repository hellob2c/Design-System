'use client';

import React from 'react';
import { Button } from '@enterprise/ds-ui';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--ds-bg-page)] p-6 text-center space-y-4">
      <p className="text-xs font-bold uppercase tracking-wider text-red-600">Error</p>
      <h1 className="text-2xl font-extrabold text-[#233B50]">Something went wrong</h1>
      <p className="text-sm text-slate-600 max-w-md">
        {error.message || 'An unexpected error occurred.'}
      </p>
      <Button variant="primary" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
