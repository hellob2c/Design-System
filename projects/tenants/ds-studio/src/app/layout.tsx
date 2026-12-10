import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DS Studio — Component Catalog & Design Tools',
  description: 'Shared UI component catalog, section designer, and design system tooling.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
