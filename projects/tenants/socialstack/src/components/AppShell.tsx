'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Button,
  SiteFooter,
  SiteHeader,
  StatusPill,
} from '@enterprise/ds-ui';
import tenantConfig from '../../tenant.config.json';

interface NavItem {
  label: string;
  href: string;
  group: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', group: 'Overview' },
  { label: 'Clients', href: '/clients', group: 'Clients & Brands' },
  { label: 'Content Library', href: '/content-library', group: 'Content & Production' },
  { label: 'Content Calendar', href: '/content-calendar', group: 'Content & Production' },
  { label: 'Approvals', href: '/approvals', group: 'Publishing & Approvals' },
  { label: 'Publishing Queue', href: '/publishing-queue', group: 'Publishing & Approvals' },
  { label: 'Analytics', href: '/analytics', group: 'Insights' },
  { label: 'Team & Tasks', href: '/team', group: 'Administration' },
  { label: 'Settings', href: '/settings', group: 'Administration' },
];

const NAV_GROUPS = [
  'Overview',
  'Clients & Brands',
  'Content & Production',
  'Publishing & Approvals',
  'Insights',
  'Administration',
];

export interface AppShellProps {
  title: string;
  subtitle?: string;
  user?: {
    name: string;
    email: string;
    role: string;
  } | null;
  children: React.ReactNode;
}

export function AppShell({ title, subtitle, user, children }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--ds-bg-page)]">
      <SiteHeader
        tenant={tenantConfig}
        templateId="frosted-enterprise"
        activeRoute={pathname}
      />

      <div className="flex-1 flex max-w-[1440px] w-full mx-auto">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 border-r border-slate-200 bg-white px-4 py-6">
          <div className="mb-6 px-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Workspace
              </span>
              <StatusPill tone="info" label="v0.1.0" />
            </div>
            <p className="mt-1 text-sm font-bold text-[#233B50]">
              SocialStack Demo
            </p>
          </div>

          <nav className="flex-1 space-y-5" aria-label="Sidebar Navigation">
            {NAV_GROUPS.map((group) => {
              const items = NAV_ITEMS.filter((i) => i.group === group);
              return (
                <div key={group}>
                  <p className="px-2 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {group}
                  </p>
                  <ul className="space-y-0.5">
                    {items.map((item) => {
                      const active =
                        pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                              active
                                ? 'bg-[#233B50] text-white'
                                : 'text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </nav>

          {user && (
            <div className="mt-6 pt-4 border-t border-slate-200 px-2 space-y-2">
              <div>
                <p className="text-xs font-semibold text-slate-900 truncate">
                  {user.name}
                </p>
                <p className="text-[11px] text-slate-500 truncate">
                  {user.role.replace(/_/g, ' ')}
                </p>
              </div>
              <Button
                variant="neutral"
                size="sm"
                onClick={handleLogout}
                className="w-full"
              >
                Sign out
              </Button>
            </div>
          )}
        </aside>

        {/* Mobile Nav Toggle */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200">
            <span className="text-sm font-bold text-[#233B50]">{title}</span>
            <Button
              variant="neutral"
              size="sm"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? 'Close Menu' : 'Menu'}
            </Button>
          </div>

          {mobileOpen && (
            <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 space-y-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                    pathname === item.href
                      ? 'bg-[#233B50] text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          )}

          {/* Main Content */}
          <main className="flex-1 p-6 lg:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#336B87]">
                  {tenantConfig.name}
                </p>
                <h1 className="text-2xl font-extrabold text-[#233B50]">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-sm text-slate-600 mt-1">{subtitle}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Link href="/content-library">
                  <Button variant="primary" size="sm">
                    + Create post
                  </Button>
                </Link>
              </div>
            </div>

            {children}
          </main>
        </div>
      </div>

      <SiteFooter tenant={tenantConfig} templateId="enterprise-columns" />
    </div>
  );
}
