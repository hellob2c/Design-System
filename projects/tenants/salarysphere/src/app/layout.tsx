import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SalarySphere',
  description: 'Enterprise React + Next.js application powered by Design System tokens.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
