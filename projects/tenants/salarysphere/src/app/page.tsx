import React from 'react';
import { Button, SiteFooter, SiteHeader, StatusPill } from '@enterprise/ds-ui';
import tenantConfig from '../../tenant.config.json';

export default function HomePage() {
  const routes = ["/","/dashboard","/users","/settings","/login"];
  return (
    <div className="min-h-screen flex flex-col bg-[var(--ds-bg-page)]">
      <SiteHeader tenant={tenantConfig} templateId="frosted-enterprise" activeRoute="/" />
      <main className="flex-1 max-w-6xl w-full mx-auto p-8 space-y-6">
        <section className="rounded-2xl p-8 text-white bg-[var(--ds-brand-navy)] shadow-lg">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <p className="text-xs uppercase tracking-widest text-emerald-300 font-bold">
                MULTI-TENANT • HYBRID • App Router
              </p>
              <h1 className="text-3xl font-extrabold mt-1">{tenantConfig.name}</h1>
              <p className="text-slate-300 mt-2 max-w-2xl">{tenantConfig.description}</p>
            </div>
            <StatusPill tone="success" label={tenantConfig.status || 'Active'} />
          </div>
          <div className="mt-6 flex gap-3">
            <Button variant="primary">Primary Action</Button>
            <Button variant="neutral">Tenant Routes ({routes.length})</Button>
          </div>
        </section>
      </main>
      <SiteFooter tenant={tenantConfig} templateId="enterprise-columns" />
    </div>
  );
}
