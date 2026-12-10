import Link from 'next/link';

export default function StudioHomePage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        DS Studio
      </h1>
      <p className="mt-1 text-sm text-slate-500">
        Unified workspace for your shared UI library and design tools.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link
          href="/catalog"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
        >
          <h2 className="text-sm font-semibold text-slate-900">Component Catalog</h2>
          <p className="mt-1 text-xs text-slate-500">
            Browse, search, and copy all 555+ @enterprise/ds-ui components.
          </p>
        </Link>

        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-5">
          <h2 className="text-sm font-semibold text-slate-700">Section Designer</h2>
          <p className="mt-1 text-xs text-slate-400">
            Ready for import—will share state directly with Component Catalog.
          </p>
        </div>
      </div>
    </main>
  );
}
