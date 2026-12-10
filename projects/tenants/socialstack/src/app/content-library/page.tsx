import React from 'react';
import { EmptyState } from '@enterprise/ds-ui';
import { requireAuth } from '@/lib/auth/rbac';
import { AppShell } from '@/components/AppShell';

export default async function ContentLibraryPage() {
  const session = await requireAuth();
  return (
    <AppShell
      title="Content Library"
      subtitle="Create, review, and organize posts across campaigns and platforms."
      user={session}
    >
      <EmptyState
        title="Content library ready for Phase 2"
        description="Table, card, and calendar views with full workflow statuses will be enabled in Phase 2."
      />
    </AppShell>
  );
}
