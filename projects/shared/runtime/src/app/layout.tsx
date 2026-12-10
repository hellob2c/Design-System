import './globals.css';
import type { Metadata } from 'next';
import { WorkbenchHotkeyOverlay } from '@/components/WorkbenchHotkeyOverlay';

export const metadata: Metadata = {
  title: 'Multi-Tenant Design System Runtime',
  description: 'Shared Next.js runtime serving tenant configurations from /projects/tenants/*'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
        <WorkbenchHotkeyOverlay />
      </body>
    </html>
  );
}
