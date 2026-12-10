import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SocialStack',
  description: 'SocialStack is a multi-client social-media management platform for agencies and growing brands. It helps teams manage clients, brand kits, creatives, approvals, publishing schedules, social-media performance, and campaign reporting from one workspace.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
