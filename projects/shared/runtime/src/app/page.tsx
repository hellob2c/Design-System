import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import { Card, StatusPill } from '@enterprise/ds-ui';

export const dynamic = 'force-dynamic';

interface TenantCard {
  slug: string;
  name: string;
  description: string;
  architecture: string;
  status: string;
  primaryColor: string;
  routes: string[];
}

export default function RuntimeDirectoryPage() {
  const tenantsDir = path.resolve(process.cwd(), '../../tenants');
  const slugs = fs.existsSync(tenantsDir) ? fs.readdirSync(tenantsDir) : [];

  const tenants: TenantCard[] = slugs
    .map((slug) => {
      const cfgPath = path.join(tenantsDir, slug, 'tenant.config.json');
      if (!fs.existsSync(cfgPath)) return null;
      const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
      return {
        slug: cfg.slug || slug,
        name: cfg.name || slug,
        description: cfg.description || 'Enterprise Next.js tenant workspace.',
        architecture: cfg.architecture || 'hybrid',
        status: cfg.status || 'Active',
        primaryColor: cfg.theme?.brandPrimary || '#009b4d',
        routes: Array.isArray(cfg.routes) ? cfg.routes : ['/']
      };
    })
    .filter((t): t is TenantCard => Boolean(t));

  return (
    <main className="min-h-screen bg-[#f3f6fa] p-6 sm:p-10">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="rounded-2xl p-7 text-white bg-[#0d2847] shadow-lg flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-300">
              @enterprise/runtime • Single .next Build • Shared @enterprise/ds-ui
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">Multi-Tenant Runtime Directory</h1>
            <p className="text-slate-300 text-sm mt-1">Select any tenant workspace below to launch its themed Next.js experience.</p>
          </div>
          <StatusPill tone="success" label={`${tenants.length} Tenants Active`} />
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {tenants.map((t) => (
            <Link key={t.slug} href={`/${t.slug}`} className="block group">
              <Card className="h-full hover:-translate-y-0.5 hover:shadow-md transition border-t-4" >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="w-3.5 h-3.5 rounded-full shrink-0" style={{ backgroundColor: t.primaryColor }} />
                    <h2 className="font-extrabold text-slate-900 group-hover:text-emerald-700 transition">{t.name}</h2>
                  </div>
                  <StatusPill tone={t.status === 'Active' ? 'success' : 'info'} label={t.status} />
                </div>
                <p className="text-xs font-mono text-slate-400 mt-1">/{t.slug} • {t.architecture}</p>
                <p className="text-xs text-slate-600 mt-2.5 line-clamp-2">{t.description}</p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{t.routes.length} routes</span>
                  <span className="font-bold text-blue-600">Launch Tenant →</span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
