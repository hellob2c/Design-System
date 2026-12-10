import React from 'react';
import { UiElement, isUiElementType } from './UiElement';

export interface SaasSectionItemEntry {
  label?: string;
  title?: string;
  subtitle?: string;
  value?: string;
  meta?: string;
}

export interface SaasSectionCustomProps {
  [key: string]: any;
  badge?: string;
  title?: string;
  subtitle?: string;
  primaryCta?: string;
  secondaryCta?: string;
  tone?: string;
  items?: SaasSectionItemEntry[];
}

export interface SaasSectionItem {
  type: string;
  variant?: string;
  props?: SaasSectionCustomProps;
}

export interface SaasSectionsProps {
  sections: SaasSectionItem[];
  tenantName: string;
  tenantDescription?: string;
  version?: string;
  onPrimaryAction?: () => void;
}

export function SaasSections({
  sections,
  tenantName,
  tenantDescription,
  version = '0.1.0',
  onPrimaryAction
}: SaasSectionsProps) {
  const renderSingleBlock = (comp: string, title: string, subtitle: string, html?: string, block?: Record<string, any>) => {
    if (comp === 'heading') {
      const level = String(block?.level || 'h2').toLowerCase();
      const align = block?.align || 'left';
      const sizeCls = level === 'h1' ? 'text-2xl md:text-3xl font-extrabold' : level === 'h3' ? 'text-lg font-bold' : 'text-xl font-extrabold';
      const alignCls = align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left';
      return <div className={`${sizeCls} ${alignCls} text-[var(--ds-brand-navy)] tracking-tight`}>{title || 'Section heading'}</div>;
    }
    if (comp === 'el-richtext' || comp === 'richtext') {
      const html = block?.props?.html || block?.html || block?.text || '';
      const cls = block?.variant === 'card'
        ? 'rounded-[var(--ds-radius-lg)] bg-white border border-slate-200 p-5 shadow-sm'
        : '';
      return (
        <div
          className={`${cls} text-sm text-slate-700 leading-relaxed space-y-2 [&_h2]:text-lg [&_h2]:font-extrabold [&_h2]:text-[var(--ds-brand-navy)] [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-[var(--ds-brand-navy)] [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:underline`}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }
    if (comp === 'paragraph' || comp === 'text') {
      const text = block?.text || block?.content || title || subtitle;
      return <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{text}</p>;
    }
    if (comp === 'list') {
      const rawItems = Array.isArray(block?.items)
        ? block.items
        : String(block?.text || title || '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
      return (
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
          {(rawItems.length > 0 ? rawItems : ['List item 1', 'List item 2']).map((li: any, idx: number) => (
            <li key={idx}>{typeof li === 'string' ? li : (li?.label || li?.title || String(li))}</li>
          ))}
        </ul>
      );
    }
    if (comp === 'quote') {
      return (
        <blockquote className="border-l-4 pl-4 py-1 text-sm italic text-slate-600" style={{ borderColor: 'var(--ds-brand-primary)' }}>
          {block?.text || title}
        </blockquote>
      );
    }
    if (comp === 'divider') {
      return <hr className="border-slate-200 my-2" />;
    }
    if (comp === 'code') {
      return <pre className="rounded-lg bg-slate-900 text-slate-100 p-3 text-xs font-mono overflow-x-auto">{block?.text || title}</pre>;
    }
    if (comp === 'html') {
      return <div className="text-xs text-slate-700" dangerouslySetInnerHTML={{ __html: html || '' }} />;
    }
    if (comp === 'kpi') {
      return (
        <>
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{title}</div>
          <div className="text-2xl font-extrabold text-[var(--ds-brand-navy)]">98.4%</div>
          <div className="text-xs font-semibold text-emerald-600">+12.5% this month</div>
        </>
      );
    }
    if (comp === 'button') {
      return (
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-slate-600">{title}</span>
          <button type="button" onClick={onPrimaryAction} className="px-3 py-1.5 rounded-[var(--ds-radius-md)] text-xs font-bold text-white cursor-pointer" style={{ backgroundColor: 'var(--ds-brand-primary)' }}>
            {title}
          </button>
        </div>
      );
    }
    if (comp === 'pill') {
      return (
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-[var(--ds-brand-navy)]">{title}</span>
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700">● Active</span>
        </div>
      );
    }
    if (comp === 'input') {
      return (
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-[var(--ds-brand-navy)]">{title}</label>
          <input type="text" placeholder={`Enter ${title.toLowerCase()}...`} className="w-full px-3 py-1.5 rounded-[var(--ds-radius-md)] border border-slate-200 text-xs" />
        </div>
      );
    }
    if (comp === 'avatar') {
      return (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0" style={{ backgroundColor: 'var(--ds-brand-primary)' }}>
            {title.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="text-xs font-bold text-[var(--ds-brand-navy)]">{title}</div>
            <div className="text-[11px] text-slate-500">{subtitle}</div>
          </div>
        </div>
      );
    }
    if (comp === 'alert') {
      return (
        <div className="rounded-[var(--ds-radius-md)] bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
          <strong className="font-bold">{title}:</strong> {subtitle}
        </div>
      );
    }
    if (comp === 'media') {
      return (
        <div className="h-24 rounded-[var(--ds-radius-md)] flex items-center justify-center text-xs font-bold text-white" style={{ background: 'linear-gradient(135deg, var(--ds-brand-navy), var(--ds-brand-primary))' }}>
          {title}
        </div>
      );
    }
    return (
      <>
        <div className="text-sm font-bold text-[var(--ds-brand-navy)]">{title}</div>
        <p className="text-xs text-slate-500">{subtitle}</p>
      </>
    );
  };

  const renderCellContent = (it: Record<string, any> | null, fallbackTitle: string, subtitle: string) => {
    const blocks = Array.isArray(it?.blocks) && it.blocks.length > 0 ? it.blocks : null;
    if (blocks) {
      return (
        <div className="space-y-3">
          {blocks.map((b: Record<string, any>, bIdx: number) => (
            <div key={bIdx}>
              {isUiElementType(b.component)
                ? <UiElement type={b.component} variant={b.variant} props={b.props} />
                : renderSingleBlock(b.component || 'card', b.title || fallbackTitle, subtitle, b.html)}
            </div>
          ))}
        </div>
      );
    }
    return renderSingleBlock(it?.component || 'card', it?.title || fallbackTitle, subtitle, it?.html);
  };
  const renderSection = (sec: SaasSectionItem, idx: number) => {
        const key = `${sec.type}-${sec.variant || 'default'}-${idx}`;
        const p = sec.props || {};
        if (sec.type === 'iframe') {
          const src = (p as { src?: string }).src || '';
          if (!src) return null;
          return (
            <section key={key} className="rounded-[var(--ds-radius-lg)] bg-white border border-slate-200 overflow-hidden shadow-sm">
              <iframe
                src={src}
                title={p.title || 'Embedded Document'}
                scrolling="no"
                onLoad={(e) => {
                  try {
                    const iframe = e.currentTarget;
                    const doc = iframe.contentDocument || iframe.contentWindow?.document;
                    if (doc && doc.body) {
                      iframe.style.height = `${Math.max(doc.body.scrollHeight, doc.documentElement.scrollHeight) + 24}px`;
                    }
                  } catch {
                    // ignore cross-origin
                  }
                }}
                className="w-full min-h-[85vh] border-0 bg-white overflow-hidden"
              />
            </section>
          );
        }

        if (sec.type === 'hero') {
          const heroBadge = p.badge || `${tenantName} · v${version}`;
          const heroTitle = p.title || (sec.variant === 'centered-gradient' ? 'Ship enterprise SaaS experiences 10x faster' : `Build & scale modern products with ${tenantName}`);
          const heroSub = p.subtitle || tenantDescription || (sec.variant === 'centered-gradient'
            ? `Unified design tokens, multi-tenant runtime, and production-grade components for ${tenantName}.`
            : 'Enterprise-ready workflows, live design tokens, and multi-tenant architecture out of the box.');
          const heroPrimary = p.primaryCta || (sec.variant === 'centered-gradient' ? 'Start Free Trial' : 'Get Started Free');
          const heroSecondary = p.secondaryCta || (sec.variant === 'centered-gradient' ? 'View Pricing' : 'Explore Features');
          if (sec.variant === 'centered-gradient') {
            return (
              <section
                key={key}
                className={`relative overflow-hidden ${p.videoUrl ? 'w-screen left-1/2 -translate-x-1/2 rounded-none -mt-6 min-h-[500px] lg:min-h-[560px] flex items-center py-12 lg:py-16 px-6 sm:px-10' : 'rounded-[var(--ds-radius-lg)] p-10 md:p-16'} text-center text-white shadow-md`}
                style={{ background: 'linear-gradient(135deg, var(--ds-brand-navy), var(--ds-brand-primary))' }}
              >
                {(() => {
                  const videos = Array.isArray((p as { videoUrls?: string[] }).videoUrls) && (p as { videoUrls?: string[] }).videoUrls!.length > 0
                    ? (p as { videoUrls?: string[] }).videoUrls!
                    : (p.videoUrl ? [p.videoUrl] : []);
                  if (!videos.length) return null;
                  return (
                    <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      src={videos[0]}
                      onTimeUpdate={(e) => {
                        const v = e.currentTarget;
                        if (!v.duration) return;
                        const nearEdge = v.currentTime < 0.6 || (v.duration - v.currentTime) < 0.6;
                        v.style.opacity = nearEdge ? '0.08' : '0.3';
                      }}
                      className="absolute inset-0 w-full h-full object-cover opacity-30 transition-opacity duration-700 ease-in-out pointer-events-none"
                    />
                  );
                })()}
                {(() => {
                  const videos = Array.isArray((p as { videoUrls?: string[] }).videoUrls) && (p as { videoUrls?: string[] }).videoUrls!.length > 0
                    ? (p as { videoUrls?: string[] }).videoUrls!
                    : (p.videoUrl ? [p.videoUrl] : []);
                  const sideVideo = videos.length > 1 ? videos[1] : null;
                  if (sideVideo) {
                    return (
                      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left">
                        <div className="lg:col-span-7">
                          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/15 mb-4">
                            {heroBadge}
                          </span>
                          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
                            {heroTitle}
                          </h1>
                          <p className="mt-4 text-sm md:text-base text-white/85 max-w-2xl">
                            {heroSub}
                          </p>
                          <div className="mt-7 flex flex-wrap gap-3">
                            <button
                              type="button"
                              onClick={onPrimaryAction}
                              className="px-5 py-2.5 rounded-[var(--ds-radius-md)] text-sm font-bold bg-white text-[var(--ds-brand-navy)] hover:opacity-95 transition cursor-pointer"
                            >
                              {heroPrimary}
                            </button>
                            <a
                              href="#pricing"
                              className="px-5 py-2.5 rounded-[var(--ds-radius-md)] text-sm font-semibold border border-white/30 text-white hover:bg-white/10 transition"
                            >
                              {heroSecondary}
                            </a>
                          </div>
                        </div>
                        <div className="lg:col-span-5">
                          <div className="rounded-2xl overflow-hidden border border-white/25 shadow-2xl bg-black/30">
                            <video
                              autoPlay
                              muted
                              loop
                              playsInline
                              src={sideVideo}
                              className="w-full h-auto object-cover"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return (
                    <div className="relative z-10">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/15 mb-4">
                  {heroBadge}
                </span>
                <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight max-w-3xl mx-auto leading-tight">
                  {heroTitle}
                </h1>
                <p className="mt-4 text-sm md:text-base text-white/85 max-w-2xl mx-auto">
                  {heroSub}
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={onPrimaryAction}
                    className="px-5 py-2.5 rounded-[var(--ds-radius-md)] text-sm font-bold bg-white text-[var(--ds-brand-navy)] hover:opacity-95 transition cursor-pointer"
                  >
                    {heroPrimary}
                  </button>
                  <a
                    href="#pricing"
                    className="px-5 py-2.5 rounded-[var(--ds-radius-md)] text-sm font-semibold border border-white/30 text-white hover:bg-white/10 transition"
                  >
                    {heroSecondary}
                  </a>
                </div>
                    </div>
                  );
                })()}
              </section>
            );
          }
          return (
            <section
              key={key}
              className="rounded-[var(--ds-radius-lg)] bg-white border border-slate-200 p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm"
            >
              <div className="lg:col-span-7 space-y-4">
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: 'var(--ds-brand-primary)' }}
                >
                  {p.badge || `${tenantName} · SaaS Platform`}
                </span>
                <h1 className="text-3xl md:text-5xl font-extrabold text-[var(--ds-brand-navy)] tracking-tight leading-tight">
                  {heroTitle}
                </h1>
                <p className="text-sm md:text-base text-slate-600 max-w-xl">
                  {heroSub}
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={onPrimaryAction}
                    className="px-5 py-2.5 rounded-[var(--ds-radius-md)] text-sm font-bold text-white shadow-sm hover:opacity-95 transition cursor-pointer"
                    style={{ backgroundColor: 'var(--ds-brand-primary)' }}
                  >
                    {heroPrimary}
                  </button>
                  <a
                    href="#features"
                    className="px-5 py-2.5 rounded-[var(--ds-radius-md)] text-sm font-semibold bg-slate-100 text-[var(--ds-brand-navy)] hover:bg-slate-200 transition"
                  >
                    {heroSecondary}
                  </a>
                </div>
              </div>
              <div
                className="lg:col-span-5 h-56 md:h-64 rounded-[var(--ds-radius-lg)] p-6 flex flex-col justify-between text-white"
                style={{ background: 'linear-gradient(135deg, var(--ds-brand-navy), var(--ds-brand-primary))' }}
              >
                <div className="text-xs font-bold uppercase tracking-wider opacity-80">Live Tenant Runtime</div>
                <div className="space-y-2">
                  <div className="text-2xl font-extrabold">99.99% Uptime</div>
                  <div className="text-xs opacity-85">Powered by @enterprise/ds-ui design tokens</div>
                </div>
              </div>
            </section>
          );
        }

        if (sec.type === 'features') {
          const defaultItems = [
            { title: 'Instant Token Sync', desc: 'Update brand colors, typography, and spacing across every tenant in real time.' },
            { title: 'Multi-Tenant Routing', desc: 'Isolated tenant configurations with shared high-performance Next.js runtime.' },
            { title: 'Enterprise Security', desc: 'Role-based access, audit trails, and strict WCAG AA contrast compliance.' }
          ];
          const items = Array.isArray(p.items) && p.items.length > 0
            ? p.items.map((it, i) => ({
                title: it.title || it.label || `Feature ${i + 1}`,
                desc: (it as { description?: string }).description || it.subtitle || it.value || ''
              }))
            : defaultItems;
          return (
            <section key={key} id="features" className="rounded-[var(--ds-radius-lg)] bg-slate-50/80 border border-slate-200/90 p-6 sm:p-8 space-y-6">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--ds-brand-navy)]">{p.title || 'Everything you need to ship'}</h2>
                <p className="text-sm text-slate-600">{p.subtitle || 'Modular capabilities designed for high-velocity product teams.'}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {items.map((f, fIdx) => (
                  <div key={`${f.title}-${fIdx}`} className="rounded-[var(--ds-radius-lg)] bg-white border border-slate-200 p-6 space-y-2.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[var(--ds-brand-primary)]/40">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: 'var(--ds-brand-primary)' }}>
                      ✓
                    </div>
                    <h3 className="text-base font-bold text-[var(--ds-brand-navy)]">{f.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          );
        }

        if (sec.type === 'pricing') {
          const tiers = [
            { name: 'Starter', price: '$29', desc: 'For small teams launching fast.', featured: false, perks: ['Up to 3 tenants', 'Core UI components', 'Community support'] },
            { name: 'Pro', price: '$79', desc: 'For growing SaaS & product orgs.', featured: true, perks: ['Unlimited tenants', 'Custom design tokens', 'Priority support'] },
            ...(sec.variant === 'two-tier' ? [] : [{ name: 'Enterprise', price: 'Custom', desc: 'Dedicated SLA & governance.', featured: false, perks: ['SSO & Audit logs', 'Dedicated runtime', '24/7 engineering SLA'] }])
          ];
          return (
            <section key={key} id="pricing" className="space-y-6">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--ds-brand-navy)]">{p.title || 'Simple, transparent pricing'}</h2>
                <p className="text-sm text-slate-600">{p.subtitle || 'Start free and scale as your organization grows.'}</p>
              </div>
              <div className={`grid grid-cols-1 ${tiers.length === 2 ? 'md:grid-cols-2 max-w-3xl mx-auto' : 'md:grid-cols-3'} gap-5`}>
                {tiers.map((tier) => (
                  <div
                    key={tier.name}
                    className={`rounded-[var(--ds-radius-lg)] p-6 space-y-4 border shadow-sm ${
                      tier.featured ? 'bg-[var(--ds-brand-navy)] text-white border-[var(--ds-brand-primary)]' : 'bg-white text-slate-800 border-slate-200'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-bold">{tier.name}</div>
                      <div className="text-3xl font-extrabold mt-1">{tier.price}<span className="text-xs font-normal opacity-75">{tier.price.startsWith('$') ? '/mo' : ''}</span></div>
                      <p className={`text-xs mt-1 ${tier.featured ? 'text-white/75' : 'text-slate-500'}`}>{tier.desc}</p>
                    </div>
                    <ul className="space-y-2 text-xs">
                      {tier.perks.map((p) => (
                        <li key={p} className="flex items-center gap-2">
                          <span style={{ color: 'var(--ds-brand-primary)' }}>✓</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={onPrimaryAction}
                      className="w-full py-2 rounded-[var(--ds-radius-md)] text-xs font-bold transition cursor-pointer"
                      style={tier.featured ? { backgroundColor: 'var(--ds-brand-primary)', color: '#fff' } : { backgroundColor: '#f1f5f9', color: 'var(--ds-brand-navy)' }}
                    >
                      Choose {tier.name}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          );
        }

        if (sec.type === 'testimonials') {
          const defaultQuotes = [
            { quote: `${tenantName} cut our frontend delivery time in half while keeping every brand consistent.`, author: 'Alex Rivera', role: 'VP of Engineering' },
            { quote: 'Switching themes and layouts across tenants without redeploying is a game changer.', author: 'Priya Sharma', role: 'Head of Design' },
            { quote: 'The cleanest multi-tenant design system workflow we have ever used.', author: 'Marcus Chen', role: 'Staff Architect' }
          ];
          const quotes = Array.isArray(p.items) && p.items.length > 0
            ? p.items.map((it, i) => ({
                quote: it.subtitle || it.title || 'Great multi-tenant platform.',
                author: it.label || it.title || `Customer ${i + 1}`,
                role: it.meta || 'Enterprise Leader'
              }))
            : defaultQuotes;
          return (
            <section key={key} className="space-y-6">
              <h2 className="text-2xl font-extrabold text-[var(--ds-brand-navy)] text-center">{p.title || 'Trusted by product teams'}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {quotes.map((q, qIdx) => (
                  <div key={`${q.author}-${qIdx}`} className="rounded-[var(--ds-radius-lg)] bg-white border border-slate-200 p-5 space-y-3 shadow-sm">
                    <p className="text-xs text-slate-600 leading-relaxed">&ldquo;{q.quote}&rdquo;</p>
                    <div>
                      <div className="text-xs font-bold text-[var(--ds-brand-navy)]">{q.author}</div>
                      <div className="text-[11px] text-slate-400">{q.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        }

        if (sec.type === 'faq') {
          const defaultFaqs = [
            { q: 'Can we customize design tokens per tenant?', a: 'Yes. Every tenant has isolated brand, typography, radius, and surface tokens.' },
            { q: 'Can we switch back to the workspace dashboard layout?', a: 'Yes. You can toggle between SaaS Landing sections and the Workspace Dashboard anytime.' }
          ];
          const faqs = Array.isArray(p.items) && p.items.length > 0
            ? p.items.map((it, i) => ({
                q: it.title || it.label || `Question ${i + 1}`,
                a: it.subtitle || it.value || ''
              }))
            : defaultFaqs;
          return (
            <section key={key} className="max-w-3xl mx-auto space-y-4">
              <h2 className="text-2xl font-extrabold text-[var(--ds-brand-navy)] text-center">{p.title || 'Frequently Asked Questions'}</h2>
              <div className="space-y-2.5">
                {faqs.map((item, fIdx) => (
                  <div key={`${item.q}-${fIdx}`} className="rounded-[var(--ds-radius-lg)] bg-white border border-slate-200 p-4 space-y-1">
                    <div className="text-sm font-bold text-[var(--ds-brand-navy)]">{item.q}</div>
                    <p className="text-xs text-slate-600">{item.a}</p>
                  </div>
                ))}
              </div>
            </section>
          );
        }

        if (sec.type === 'stats') {
          const defaultStats = [
            { value: '99.99%', label: 'Runtime Uptime', meta: 'Multi-region SLA' },
            { value: '10x', label: 'Faster Launches', meta: 'Shared DS tokens' },
            { value: '<45ms', label: 'Edge Response', meta: 'App Router SSR' },
            { value: '100%', label: 'WCAG AA', meta: 'Contrast verified' }
          ];
          const stats = Array.isArray(p.items) && p.items.length > 0
            ? p.items.map((it, i) => ({
                value: it.value || '99%',
                label: it.title || it.label || `Metric ${i + 1}`,
                meta: it.subtitle || it.meta || ''
              }))
            : defaultStats;
          const isNavy = sec.variant === 'navy-band' || p.tone === 'navy';
          return (
            <section
              key={key}
              className={`rounded-[var(--ds-radius-lg)] p-6 md:p-8 ${isNavy ? 'text-white' : 'bg-white border border-slate-200 shadow-sm'}`}
              style={isNavy ? { backgroundColor: 'var(--ds-brand-navy)' } : undefined}
            >
              {(p.title || p.subtitle) && (
                <div className="text-center max-w-2xl mx-auto mb-6 space-y-1">
                  <h2 className={`text-xl md:text-2xl font-extrabold ${isNavy ? 'text-white' : 'text-[var(--ds-brand-navy)]'}`}>{p.title || 'Platform at Scale'}</h2>
                  {p.subtitle && <p className={`text-xs ${isNavy ? 'text-white/75' : 'text-slate-500'}`}>{p.subtitle}</p>}
                </div>
              )}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                {stats.map((st, sIdx) => (
                  <div key={`${st.label}-${sIdx}`} className={`rounded-[var(--ds-radius-md)] p-4 ${isNavy ? 'bg-white/10' : 'bg-slate-50 border border-slate-100'}`}>
                    <div className="text-2xl md:text-3xl font-extrabold" style={{ color: isNavy ? '#ffffff' : 'var(--ds-brand-primary)' }}>{st.value}</div>
                    <div className={`text-xs font-bold mt-1 ${isNavy ? 'text-white' : 'text-[var(--ds-brand-navy)]'}`}>{st.label}</div>
                    {st.meta && <div className={`text-[11px] mt-0.5 ${isNavy ? 'text-white/70' : 'text-slate-500'}`}>{st.meta}</div>}
                  </div>
                ))}
              </div>
            </section>
          );
        }

        if (sec.type === 'logo-cloud') {
          const defaultLogos = ['Acme Corp', 'Vanguard Cloud', 'Northstar AI', 'FinCore Global', 'Helios Labs'];
          const logos = Array.isArray(p.items) && p.items.length > 0
            ? p.items.map((it, i) => it.title || it.label || `Partner ${i + 1}`)
            : defaultLogos;
          return (
            <section key={key} className="rounded-[var(--ds-radius-lg)] bg-white border border-slate-200 px-6 py-5 shadow-sm text-center space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {p.title || `Trusted by engineering teams building with ${tenantName}`}
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {logos.map((name, lIdx) => (
                  <span key={`${name}-${lIdx}`} className="px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-bold text-[var(--ds-brand-navy)]">
                    {name}
                  </span>
                ))}
              </div>
            </section>
          );
        }

        if (sec.type === 'workspace-hero') {
          return (
            <section
              key={key}
              className="rounded-[var(--ds-radius-lg)] text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm"
              style={{ background: 'linear-gradient(125deg, var(--ds-brand-navy) 0%, var(--ds-brand-primary) 100%)' }}
            >
              <div className="space-y-2 max-w-2xl">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/15 border border-white/20">
                  {p.badge || '@enterprise/ds-ui Connected • Route /'}
                </span>
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">{p.title || tenantName}</h2>
                <p className="text-xs md:text-sm text-white/85">
                  {p.subtitle || tenantDescription || 'Enterprise React + Next.js application powered by Design System tokens.'}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={onPrimaryAction}
                  className="px-4 py-2 rounded-[var(--ds-radius-md)] text-xs font-bold text-white shadow-sm cursor-pointer"
                  style={{ backgroundColor: 'var(--ds-brand-primary)' }}
                >
                  {p.primaryCta || 'Inspect Tenant Specs'}
                </button>
                <button
                  type="button"
                  onClick={onPrimaryAction}
                  className="px-4 py-2 rounded-[var(--ds-radius-md)] text-xs font-bold bg-white text-[var(--ds-brand-navy)] hover:bg-slate-100 cursor-pointer"
                >
                  {p.secondaryCta || 'Open DS Modal'}
                </button>
              </div>
            </section>
          );
        }

        if (sec.type === 'workspace-kpi') {
          const kpis = [
            { label: 'SHARED LIBRARY', value: '@enterprise/ds-ui', sub: '25 Components Linked' },
            { label: 'ACTIVE ROUTES', value: '3', sub: 'Dynamic App Router' },
            { label: 'ARCHITECTURE', value: 'hybrid', sub: 'App Router' },
            { label: 'TENANT', value: tenantName, sub: `v${version}` }
          ];
          return (
            <section key={key} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {kpis.map((k) => (
                <div key={k.label} className="rounded-[var(--ds-radius-lg)] bg-white border border-slate-200 p-4 shadow-sm">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{k.label}</div>
                  <div className="text-lg font-extrabold text-[var(--ds-brand-navy)] mt-1 truncate">{k.value}</div>
                  <div className="text-xs text-emerald-600 font-semibold mt-0.5">{k.sub}</div>
                </div>
              ))}
            </section>
          );
        }

        if (sec.type === 'workspace-table') {
          const rows = [
            { id: 'USR-101', name: 'Aarav Sharma', role: 'Principal Architect', module: 'Design Tokens', status: 'Active' },
            { id: 'USR-102', name: 'Maya Lin', role: 'Lead Product Designer', module: 'Shared UI', status: 'Active' },
            { id: 'USR-103', name: 'Karan Mehta', role: 'Frontend Engineer', module: 'App Router', status: 'In Review' },
            { id: 'USR-104', name: 'Elena Rostova', role: 'QA Governance', module: 'Accessibility', status: 'Active' }
          ];
          return (
            <section key={key} className="rounded-[var(--ds-radius-lg)] bg-white border border-slate-200 p-5 shadow-sm space-y-4">
              <div>
                <h3 className="text-base font-extrabold text-[var(--ds-brand-navy)]">{p.title || 'Tenant Workspace Activity'}</h3>
                <p className="text-xs text-slate-500">{p.subtitle || 'Live member governance & module ownership'}</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      <th className="py-2 pr-4">ID</th>
                      <th className="py-2 pr-4">Member</th>
                      <th className="py-2 pr-4">Role</th>
                      <th className="py-2 pr-4">Module</th>
                      <th className="py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {rows.map((r) => (
                      <tr key={r.id}>
                        <td className="py-2.5 pr-4 font-mono text-slate-500">{r.id}</td>
                        <td className="py-2.5 pr-4 font-semibold text-slate-800">{r.name}</td>
                        <td className="py-2.5 pr-4 text-slate-600">{r.role}</td>
                        <td className="py-2.5 pr-4 text-slate-600">{r.module}</td>
                        <td className="py-2.5">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${r.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                            {r.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        }

        if (sec.type === 'grid-system') {
          const sp = sec.props || {};
          const cols = Number(sp.cols) || (sec.variant === '4-col' ? 4 : sec.variant === '3-col' ? 3 : sec.variant === '6-col' ? 6 : sec.variant === '1-col' ? 1 : 2);
          const gap = Number(sp.gap ?? 16);
          const align = sp.alignItems || 'stretch';
          const justify = sp.justifyItems || 'stretch';
          const count = Number(sp.count) || cols;
          return (
            <section
              key={key}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(var(--ds-grid-cols),minmax(0,1fr))]"
              style={{
                ['--ds-grid-cols' as any]: cols,
                gap: `${gap}px`,
                alignItems: align,
                justifyItems: justify
              }}
            >
              {Array.from({ length: count }).map((_, i) => {
                const it = (Array.isArray(sp.items) ? sp.items[i] : null) as Record<string, any> | null;
                const cs = Number(it?.colSpan || 1);
                const rs = Number(it?.rowSpan || 1);
                const spanMap: Record<number, string> = { 1: '', 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4', 6: 'lg:col-span-6' };
                const rowMap: Record<number, string> = { 1: '', 2: 'lg:row-span-2', 3: 'lg:row-span-3', 4: 'lg:row-span-4' };
                return (
                  <div
                    key={i}
                    className={`w-full rounded-[var(--ds-radius-lg)] bg-white border border-slate-200 p-5 shadow-sm space-y-1.5 ${spanMap[cs] || ''} ${rowMap[rs] || ''}`}
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Grid Column {i + 1}</div>
                    {renderCellContent(it, `${tenantName} Block ${i + 1}`, `CSS Grid (${cols} cols · ${gap}px gap${cs > 1 || rs > 1 ? ` · ${cs}×${rs}` : ''})`)}
                  </div>
                );
              })}
            </section>
          );
        }

        if (sec.type === 'flex-system') {
          const sp = sec.props || {};
          const dir = sp.direction || (sec.variant === 'stack' ? 'column' : 'row');
          const wrap = sp.wrap || 'wrap';
          const justify = sp.justifyContent || (sec.variant === 'space-between' ? 'space-between' : sec.variant === 'space-around' ? 'space-around' : sec.variant === 'center-stage' ? 'center' : 'flex-start');
          const align = sp.alignItems || 'stretch';
          const gap = Number(sp.gap ?? 16);
          const count = Number(sp.count) || 3;
          return (
            <section
              key={key}
              style={{
                display: 'flex',
                flexDirection: dir,
                flexWrap: wrap,
                justifyContent: justify,
                alignItems: align,
                gap: `${gap}px`
              }}
            >
              {Array.from({ length: count }).map((_, i) => {
                const it = (Array.isArray(sp.items) ? sp.items[i] : null) as Record<string, any> | null;
                const fg = it?.flexGrow !== undefined ? Number(it.flexGrow) : 1;
                const fb = it?.flexBasis || 'auto';
                return (
                  <div
                    key={i}
                    style={{ flexGrow: fg, flexBasis: fb }}
                    className="min-w-[160px] rounded-[var(--ds-radius-lg)] bg-white border border-slate-200 p-5 shadow-sm space-y-1"
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Flexbox ({dir} · {justify})</div>
                    {renderCellContent(it, `Flex Block ${i + 1}`, `Grow ${fg} · Basis ${fb}`)}
                  </div>
                );
              })}
            </section>
          );
        }

        return (
          <section
            key={key}
            className="rounded-[var(--ds-radius-lg)] p-8 text-white flex flex-col md:flex-row items-center justify-between gap-4"
            style={{ backgroundColor: p.tone === 'primary' ? 'var(--ds-brand-primary)' : 'var(--ds-brand-navy)' }}
          >
            <div>
              <h3 className="text-xl font-extrabold">{p.title || `Ready to launch with ${tenantName}?`}</h3>
              <p className="text-xs text-white/80 mt-1">{p.subtitle || 'Start your 14-day free trial—no credit card required.'}</p>
            </div>
            <button
              type="button"
              onClick={onPrimaryAction}
              className="px-5 py-2.5 rounded-[var(--ds-radius-md)] text-xs font-bold text-white shrink-0 cursor-pointer"
              style={{ backgroundColor: p.tone === 'primary' ? 'var(--ds-brand-navy)' : 'var(--ds-brand-primary)' }}
            >
              {p.primaryCta || 'Get Started Free'}
            </button>
          </section>
        );
  };

  // Consecutive basic UI elements (headings, paragraphs, lists...) flow
  // together as one content block with tighter spacing than full sections.
  type Chunk =
    | { kind: 'elements'; start: number; items: SaasSectionItem[] }
    | { kind: 'section'; idx: number; sec: SaasSectionItem };
  const chunks: Chunk[] = [];
  sections.forEach((sec, idx) => {
    const last = chunks[chunks.length - 1];
    if (isUiElementType(sec.type)) {
      if (last && last.kind === 'elements') last.items.push(sec);
      else chunks.push({ kind: 'elements', start: idx, items: [sec] });
    } else {
      chunks.push({ kind: 'section', idx, sec });
    }
  });

  return (
    <div className="space-y-12">
      {chunks.map((chunk) =>
        chunk.kind === 'elements' ? (
          <div key={`elements-${chunk.start}`} className="space-y-5">
            {chunk.items.map((el, i) => (
              <UiElement key={`${el.type}-${chunk.start + i}`} type={el.type} variant={el.variant} props={el.props} />
            ))}
          </div>
        ) : (
          <React.Fragment key={`section-${chunk.idx}`}>{renderSection(chunk.sec, chunk.idx)}</React.Fragment>
        )
      )}
    </div>
  );
}
