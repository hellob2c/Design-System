import React from 'react';
import { SiteFooter, SiteHeader } from '@enterprise/ds-ui';
import tenantConfig from '../../../tenant.config.json';

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--ds-bg-page)]">
      <SiteHeader tenant={tenantConfig} templateId="frosted-enterprise" activeRoute="/contact" />
      <main className="flex-1 max-w-3xl w-full mx-auto p-8 space-y-4">
        <h1 className="text-3xl font-extrabold text-[#233B50]">Contact SocialStack</h1>
        <p className="text-slate-600">
          Reach our team at{' '}
          <a href="mailto:hello@socialstack.in" className="text-[#336B87] underline">
            hello@socialstack.in
          </a>{' '}
          — Noida, Uttar Pradesh, India.
        </p>
      </main>
      <SiteFooter tenant={tenantConfig} templateId="enterprise-columns" />
    </div>
  );
}
