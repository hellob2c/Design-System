import React from 'react';
import { Button, SiteFooter, SiteHeader, StatusPill } from '@enterprise/ds-ui';
import tenantConfig from '../../../../tenant.config.json';

export default function AnalyticsReportsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--ds-bg-page)]">
      <SiteHeader tenant={tenantConfig} templateId="frosted-enterprise" activeRoute="/analytics/reports" />
      <section className="flex-1 max-w-5xl w-full mx-auto p-8 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--ds-brand-primary)]">{tenantConfig.name}</p>
            <h1 className="text-2xl font-extrabold text-[var(--ds-brand-navy)]">analytics/reports</h1>
          </div>
          <StatusPill tone="info" label="/analytics/reports" />
        </div>
        <div className="p-6 rounded-xl border border-slate-200 bg-white shadow-sm">
          <p className="text-sm text-slate-600 mb-4">Tenant-specific hybrid route for <code>/analytics/reports</code> using shared <code>@enterprise/ds-ui</code>.</p>
          <Button variant="primary">Save Changes</Button>
        </div>
      </section>
      <SiteFooter tenant={tenantConfig} templateId="enterprise-columns" />
    </div>
  );
}
