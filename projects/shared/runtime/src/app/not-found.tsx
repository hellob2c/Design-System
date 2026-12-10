import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="max-w-xl mx-auto p-12 text-center space-y-4">
      <h1 className="text-2xl font-extrabold text-slate-900">Tenant or Route Not Found</h1>
      <p className="text-sm text-slate-500">Check the tenant slug or return to the Multi-Tenant Runtime Directory.</p>
      <Link href="/" className="inline-block px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-semibold">
        Back to Directory
      </Link>
    </main>
  );
}
