import React from 'react';
import { EmptyState } from '@enterprise/ds-ui';
import { requireAuth } from '@/lib/auth/rbac';
import { AppShell } from '@/components/AppShell';

export default async function PublishingQueuePage() {
  const session = await requireAuth();
  return (
    <AppShell
      title="Publishing Queue"
      subtitle="Monitor scheduled jobs, OAuth connections, and publication results."
      user={session}
    >
      <EmptyState
        title="Publishing queue ready for Phase 3"
        description="Mocked and OAuth-backed publishing jobs with retry controls will be enabled in Phase 3."
      />
    </AppShell>
  );
}
