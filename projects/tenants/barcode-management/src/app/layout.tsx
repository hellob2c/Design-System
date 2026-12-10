import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Barcode Management',
  description: 'Asset tracking, QR/barcode scanning, and maintenance management tenant.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
