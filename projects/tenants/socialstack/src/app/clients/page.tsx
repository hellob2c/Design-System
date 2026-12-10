import React from 'react';
import { EmptyState } from '@enterprise/ds-ui';
import { requireAuth } from '@/lib/auth/rbac';
import { AppShell } from '@/components/AppShell';

export default async function ClientsPage() {
  const session = await requireAuth();
  return (
    <AppShell
      title="Clients"
      subtitle="Manage client brands, brand kits, contacts, and retainers."
      user={session}
    >
      <EmptyState
        title="Client directory ready for Phase 1"
        description="In Phase 1, you will onboard client brands, configure brand kits, and manage retainers here."
      />
    </AppShell>
  );
}
