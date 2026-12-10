import fs from 'fs';
import path from 'path';
import { notFound } from 'next/navigation';
import { TenantWorkspaceShell, type TenantConfigData, type TeamMember } from '@/components/TenantWorkspaceShell';

export const dynamic = 'force-dynamic';

function readAllTenants(tenantsRoot: string) {
  if (!fs.existsSync(tenantsRoot)) return [];
  return fs
    .readdirSync(tenantsRoot)
    .map((slug) => {
      const p = path.join(tenantsRoot, slug, 'tenant.config.json');
      if (!fs.existsSync(p)) return null;
      const cfg = JSON.parse(fs.readFileSync(p, 'utf8')) as TenantConfigData;
      return {
        slug: cfg.slug || slug,
        name: cfg.name || slug,
        primaryColor: cfg.theme?.brandPrimary || '#009b4d'
      };
    })
    .filter((t): t is { slug: string; name: string; primaryColor: string } => Boolean(t));
}

// Per-tenant team data written by the Create Project tool (data/members.json).
// Missing or unreadable file → empty team, so the page still renders.
function readTenantMembers(membersPath: string): TeamMember[] {
  try {
    if (!fs.existsSync(membersPath)) return [];
    const parsed = JSON.parse(fs.readFileSync(membersPath, 'utf8')) as { members?: TeamMember[] };
    return Array.isArray(parsed.members) ? parsed.members : [];
  } catch {
    return [];
  }
}

export default async function TenantRunnerPage({
  params
}: {
  params: Promise<{ tenant: string; slug?: string[] }>;
}) {
  const { tenant, slug } = await params;
  const tenantsRoot = path.resolve(process.cwd(), '../../tenants');
  const cfgPath = path.join(tenantsRoot, tenant, 'tenant.config.json');
  if (!fs.existsSync(cfgPath)) notFound();

  const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8')) as TenantConfigData;
  const routePath = '/' + (slug && slug.length > 0 ? slug.join('/') : '');
  const allTenants = readAllTenants(tenantsRoot);
  const members = readTenantMembers(path.join(tenantsRoot, tenant, 'data', 'members.json'));

  return <TenantWorkspaceShell config={cfg} routePath={routePath} allTenants={allTenants} members={members} />;
}
