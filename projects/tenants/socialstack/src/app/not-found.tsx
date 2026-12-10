import React from 'react';
import Link from 'next/link';
import { Button } from '@enterprise/ds-ui';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--ds-bg-page)] p-6 text-center space-y-4">
      <p className="text-xs font-bold uppercase tracking-wider text-[#336B87]">404</p>
      <h1 className="text-3xl font-extrabold text-[#233B50]">Page not found</h1>
      <p className="text-sm text-slate-600 max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link href="/dashboard">
        <Button variant="primary">Back to Dashboard</Button>
      </Link>
    </div>
  );
}
