import { redirect } from 'next/navigation';
import { getSession, SessionPayload } from './session';

export type AppRole =
  | 'PLATFORM_ADMIN'
  | 'AGENCY_OWNER'
  | 'ACCOUNT_MANAGER'
  | 'COPYWRITER'
  | 'DESIGNER_EDITOR'
  | 'CLIENT_APPROVER'
  | 'CLIENT_VIEWER';

export async function requireAuth(): Promise<SessionPayload> {
  const session = await getSession();
  if (!session) {
    redirect('/login');
  }
  return session;
}

export async function requireRole(
  allowedRoles: AppRole[]
): Promise<SessionPayload> {
  const session = await requireAuth();
  if (!allowedRoles.includes(session.role as AppRole)) {
    redirect('/dashboard?error=forbidden');
  }
  return session;
}
