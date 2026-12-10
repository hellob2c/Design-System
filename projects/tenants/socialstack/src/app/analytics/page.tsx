import React from 'react';
import { EmptyState } from '@enterprise/ds-ui';
import { requireAuth } from '@/lib/auth/rbac';
import { AppShell } from '@/components/AppShell';

export default async function AnalyticsPage() {
  const session = await requireAuth();
  return (
    <AppShell
      title="Analytics"
      subtitle="Track reach, engagement rate, clicks, leads, and monthly reports."
      user={session}
    >
      <EmptyState
        title="Analytics ready for Phase 4"
        description="Per-client KPIs and monthly report exports will be enabled in Phase 4."
      />
    </AppShell>
  );
}
