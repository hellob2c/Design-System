import Link from "next/link";

export default function PageHeader({
  title,
  subtitle,
  breadcrumb,
  actions,
}: {
  title?: string;
  subtitle?: string;
  breadcrumb?: { label: string; href?: string }[];
  actions?: React.ReactNode;
}) {
  return (
    <div className="w-full border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-start justify-between gap-3 px-4 sm:px-6 lg:px-8 pt-5 sm:pt-8 pb-4">
        <div className="min-w-0">
          {breadcrumb && breadcrumb.length > 0 && (
            <nav className="mb-1 flex flex-wrap items-center gap-1.5 text-xs">
              {breadcrumb.map((crumb, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  {i > 0 && <span className="text-slate-300">/</span>}
                  {crumb.href ? (
                    <Link href={crumb.href} className="text-slate-400 hover:text-slate-600 hover:underline">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-slate-400">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
          <h1 className="text-xl sm:text-2xl font-semibold text-slate-900 truncate">
            {title ?? breadcrumb?.[breadcrumb.length - 1]?.label}
          </h1>
          {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
        </div>
        {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
      </div>
    </div>
  );
}
