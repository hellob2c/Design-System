import React from 'react';
import { KpiCard, StatusPill } from '@enterprise/ds-ui';
import { requireAuth } from '@/lib/auth/rbac';
import { AppShell } from '@/components/AppShell';

export default async function DashboardPage() {
  const session = await requireAuth();

  return (
    <AppShell
      title="Dashboard"
      subtitle="Agency operations overview across active client brands."
      user={session}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title="Active Clients" value="5" trend="Phase 1 ready" />
        <KpiCard title="Pending Approvals" value="12" trend="3 due today" />
        <KpiCard title="Scheduled Posts" value="28" trend="Next 7 days" />
        <KpiCard title="Published This Month" value="64" trend="+14% vs last mo" />
      </div>

      <div className="p-6 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-[#233B50]">
            Phase 0 Foundation Active
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Signed in as <strong>{session.name}</strong> ({session.role}).
          </p>
        </div>
        <StatusPill tone="success" label="Authenticated" />
      </div>
    </AppShell>
  );
}
