import React from 'react';
import { EmptyState } from '@enterprise/ds-ui';
import { requireAuth } from '@/lib/auth/rbac';
import { AppShell } from '@/components/AppShell';

export default async function ContentCalendarPage() {
  const session = await requireAuth();
  return (
    <AppShell
      title="Content Calendar"
      subtitle="Schedule and drag-and-drop posts by client, platform, and status."
      user={session}
    >
      <EmptyState
        title="Content calendar ready for Phase 2"
        description="Interactive drag-and-drop scheduling will be enabled in Phase 2."
      />
    </AppShell>
  );
}
