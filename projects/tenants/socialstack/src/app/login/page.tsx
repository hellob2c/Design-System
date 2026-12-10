'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button, Input, SiteFooter, SiteHeader } from '@enterprise/ds-ui';
import tenantConfig from '../../../tenant.config.json';

const DEMO_ACCOUNTS = [
  { label: 'Agency Owner', email: 'owner@socialstack.in' },
  { label: 'Account Manager', email: 'am1@socialstack.in' },
  { label: 'Copywriter', email: 'writer@socialstack.in' },
  { label: 'Designer', email: 'designer@socialstack.in' },
  { label: 'Client Approver', email: 'client@socialstack.in' },
];

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/dashboard';

  const [email, setEmail] = useState('owner@socialstack.in');
  const [password, setPassword] = useState('SocialStack@123');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Sign in failed');
        setLoading(false);
        return;
      }
      router.push(redirectTo);
      router.refresh();
    } catch {
      setError('Network error while signing in.');
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--ds-bg-page)]">
      <SiteHeader
        tenant={tenantConfig}
        templateId="frosted-enterprise"
        activeRoute="/login"
      />
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md bg-white rounded-xl border border-slate-200 shadow-sm p-8 space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#336B87]">
              {tenantConfig.name}
            </p>
            <h1 className="text-2xl font-extrabold text-[#233B50] mt-1">
              Sign in to your workspace
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              {tenantConfig.punchline}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Work email
              </label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setEmail(e.target.value)
                }
                required
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Password
              </label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setPassword(e.target.value)
                }
                required
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </Button>
          </form>

          <div className="pt-4 border-t border-slate-200 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Demo credentials (Password: SocialStack@123)
            </p>
            <div className="flex flex-wrap gap-1.5">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => {
                    setEmail(acc.email);
                    setPassword('SocialStack@123');
                  }}
                  className="px-2.5 py-1 text-xs rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium"
                >
                  {acc.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-500 text-center">
            Need help?{' '}
            <Link href="/contact" className="text-[#336B87] underline">
              Contact support
            </Link>
          </p>
        </div>
      </main>
      <SiteFooter tenant={tenantConfig} templateId="enterprise-columns" />
    </div>
  );
}
