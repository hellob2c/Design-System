import React from 'react';
import { EmptyState } from '@enterprise/ds-ui';
import { requireAuth } from '@/lib/auth/rbac';
import { AppShell } from '@/components/AppShell';

export default async function ApprovalsPage() {
  const session = await requireAuth();
  return (
    <AppShell
      title="Approvals"
      subtitle="Review pending, overdue, and revision-requested client approvals."
      user={session}
    >
      <EmptyState
        title="Approval inbox ready for Phase 3"
        description="Client-scoped approval links and side-by-side creative previews will be enabled in Phase 3."
      />
    </AppShell>
  );
}
