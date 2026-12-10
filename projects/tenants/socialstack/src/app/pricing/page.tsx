import React from 'react';
import Link from 'next/link';
import { Button, SiteFooter, SiteHeader } from '@enterprise/ds-ui';
import tenantConfig from '../../../tenant.config.json';

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--ds-bg-page)]">
      <SiteHeader tenant={tenantConfig} templateId="frosted-enterprise" activeRoute="/pricing" />
      <main className="flex-1 max-w-5xl w-full mx-auto p-8 space-y-6">
        <div>
          <h1 className="text-3xl font-extrabold text-[#233B50]">Pricing</h1>
          <p className="text-slate-600 mt-1">Simple plans for agencies, freelancers, and marketing teams.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Starter', price: '₹4,999/mo', desc: 'Up to 5 client brands & 3 team seats' },
            { name: 'Agency Growth', price: '₹12,999/mo', desc: 'Up to 25 client brands & 10 team seats' },
            { name: 'Enterprise', price: 'Custom', desc: 'Unlimited brands, white-label portal & SLA' },
          ].map((plan) => (
            <div key={plan.name} className="p-6 rounded-xl border border-slate-200 bg-white shadow-sm space-y-3">
              <h2 className="text-lg font-bold text-[#233B50]">{plan.name}</h2>
              <p className="text-2xl font-extrabold text-[#336B87]">{plan.price}</p>
              <p className="text-sm text-slate-600">{plan.desc}</p>
              <Link href="/login" className="block pt-2">
                <Button variant="primary" className="w-full">Get started</Button>
              </Link>
            </div>
          ))}
        </div>
      </main>
      <SiteFooter tenant={tenantConfig} templateId="enterprise-columns" />
    </div>
  );
}
