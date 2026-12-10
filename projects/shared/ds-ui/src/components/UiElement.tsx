import React from 'react';

// Basic UI elements added from the "Elements" tab of the Layout Templates
// builder. Stored alongside sections as { type: 'el-*', variant, props }.
// Keep visuals in sync with renderElementPreview in js/templates-data.js.

export interface UiElementProps {
  type: string;
  variant?: string;
  props?: Record<string, any>;
}

export const isUiElementType = (type: string | undefined) => String(type || '').startsWith('el-');

const lines = (body: unknown) =>
  String(body ?? '').split('\n').map((l) => l.trim()).filter(Boolean);

const tags = (body: unknown) =>
  String(body ?? '').split(/[,\n]/).map((l) => l.trim()).filter(Boolean);

// Only allow http(s), site-relative, anchor and mailto links (no javascript:).
const safeUrl = (url: unknown) => {
  const u = String(url ?? '').trim();
  return /^(https?:\/\/|\/|#|mailto:)/i.test(u) ? u : '';
};

const DEFAULTS: Record<string, Record<string, string>> = {
  'el-heading': { text: 'Section heading', badge: 'Overview', subtitle: 'A short supporting line that explains this section.' },
  'el-paragraph': { body: 'Use this paragraph to describe the page.' },
  'el-list': { title: '', body: 'First key point\nSecond key point\nThird key point' },
  'el-quote': { body: 'Design is not just what it looks like and feels like. Design is how it works.', subtitle: 'Product Team' },
  'el-callout': { title: 'Heads up', body: 'This is an important note that readers should not miss.' },
  'el-button': { text: 'Get started', href: '#', secondaryCta: 'Learn more' },
  'el-badges': { body: 'Design, Engineering, Accessibility, Performance' },
  'el-image': { src: '', text: 'Illustration', subtitle: '' },
  'el-divider': { text: 'OR' },
  'el-card': { title: 'Card title', body: 'Short supporting text that describes this card.', text: 'Read more', href: '#' },
  'el-keyvalue': { title: 'Details', body: 'Plan: Pro\nSeats: 25' },
  'el-table': { title: '', body: 'Name, Role, Status' },
  'el-code': { text: 'example.ts', body: '' }
};

const BRAND = 'var(--ds-brand-primary)';
const NAVY = 'var(--ds-brand-navy)';

export function UiElement({ type, variant, props }: UiElementProps) {
  const p: Record<string, any> = { ...(DEFAULTS[type] || {}), ...(props || {}) };
  const align = p.align === 'center' || p.align === 'right' ? p.align : 'left';
  const alignCls = align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left';
  const justifyCls = align === 'center' ? 'justify-center' : align === 'right' ? 'justify-end' : 'justify-start';
  const Title = p.title ? <h4 className="text-base font-bold mb-3" style={{ color: NAVY }}>{p.title}</h4> : null;

  switch (type) {
    case 'el-heading': {
      if (variant === 'eyebrow') {
        return (
          <div className={`${alignCls} space-y-2`}>
            <div className="text-xs font-bold uppercase tracking-wider" style={{ color: BRAND }}>{p.badge}</div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight" style={{ color: NAVY }}>{p.text}</h2>
            {p.subtitle && <p className="text-sm md:text-base text-slate-600 max-w-2xl inline-block">{p.subtitle}</p>}
          </div>
        );
      }
      const cls = `${alignCls} font-extrabold tracking-tight leading-tight`;
      const style = { color: NAVY };
      if (variant === 'h1') return <h1 className={`${cls} text-3xl md:text-4xl`} style={style}>{p.text}</h1>;
      if (variant === 'h3') return <h3 className={`${cls} text-lg md:text-xl`} style={style}>{p.text}</h3>;
      if (variant === 'h4') return <h4 className={`${cls} text-base`} style={style}>{p.text}</h4>;
      return <h2 className={`${cls} text-2xl md:text-3xl`} style={style}>{p.text}</h2>;
    }

    case 'el-paragraph': {
      const paras = String(p.body ?? '').split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
      const size = variant === 'lead'
        ? 'text-lg text-slate-700'
        : variant === 'small'
          ? 'text-xs text-slate-500'
          : 'text-sm md:text-base text-slate-600';
      return (
        <div className={`${variant === 'two-col' ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'space-y-3 max-w-3xl'} ${alignCls} ${align === 'center' && variant !== 'two-col' ? 'mx-auto' : ''}`}>
          {paras.map((t, i) => <p key={i} className={`${size} leading-relaxed`}>{t}</p>)}
        </div>
      );
    }

    case 'el-list': {
      const items = lines(p.body);
      const marker = (i: number) => {
        if (variant === 'numbered') {
          return (
            <span className="shrink-0 w-6 h-6 rounded-full text-[11px] font-bold flex items-center justify-center text-[var(--ds-on-brand-primary,#fff)]" style={{ backgroundColor: BRAND }}>
              {i + 1}
            </span>
          );
        }
        if (variant === 'check') return <span className="shrink-0 font-bold" style={{ color: BRAND }} aria-hidden>✓</span>;
        if (variant === 'arrow') return <span className="shrink-0 font-bold" style={{ color: BRAND }} aria-hidden>→</span>;
        return <span className="shrink-0 w-2 h-2 mt-2 rounded-full" style={{ backgroundColor: BRAND }} aria-hidden />;
      };
      const ListTag = variant === 'numbered' ? 'ol' : 'ul';
      return (
        <div>
          {Title}
          <ListTag className="space-y-2.5">
            {items.map((t, i) => (
              <li key={i} className="flex items-start gap-3 text-sm md:text-base text-slate-700">
                {marker(i)}
                <span>{t}</span>
              </li>
            ))}
          </ListTag>
        </div>
      );
    }

    case 'el-quote': {
      if (variant === 'pull') {
        return (
          <figure className="text-center max-w-3xl mx-auto space-y-3 py-4">
            <div className="text-5xl leading-none font-serif" style={{ color: BRAND }} aria-hidden>&ldquo;</div>
            <blockquote className="text-xl md:text-2xl font-semibold italic text-slate-800">{p.body}</blockquote>
            {p.subtitle && <figcaption className="text-xs font-bold uppercase tracking-wider text-slate-400">— {p.subtitle}</figcaption>}
          </figure>
        );
      }
      return (
        <figure className="pl-5 border-l-4 space-y-2" style={{ borderColor: BRAND }}>
          <blockquote className="text-base md:text-lg italic text-slate-700">{p.body}</blockquote>
          {p.subtitle && <figcaption className="text-xs font-bold text-slate-500">— {p.subtitle}</figcaption>}
        </figure>
      );
    }

    case 'el-callout': {
      const tones: Record<string, [string, string]> = {
        info: ['bg-sky-50 border-sky-200 text-sky-900', 'ℹ'],
        success: ['bg-emerald-50 border-emerald-200 text-emerald-900', '✓'],
        warning: ['bg-amber-50 border-amber-200 text-amber-900', '!'],
        danger: ['bg-red-50 border-red-200 text-red-900', '✕']
      };
      const [cls, icon] = tones[variant || 'info'] || tones.info;
      return (
        <div role={variant === 'danger' || variant === 'warning' ? 'alert' : 'note'} className={`rounded-[var(--ds-radius-lg)] border p-4 flex items-start gap-3 ${cls}`}>
          <span className="shrink-0 w-6 h-6 rounded-full bg-white/70 text-xs font-extrabold flex items-center justify-center" aria-hidden>{icon}</span>
          <div className="min-w-0">
            {p.title && <div className="text-sm font-bold">{p.title}</div>}
            <div className="text-sm opacity-90">{p.body}</div>
          </div>
        </div>
      );
    }

    case 'el-button': {
      const href = safeUrl(p.href) || '#';
      const base = 'inline-flex items-center px-5 py-2.5 rounded-[var(--ds-radius-md)] text-sm font-bold transition hover:opacity-90';
      const primary = (label: string) => (
        <a href={href} className={`${base} text-[var(--ds-on-brand-primary,#fff)] shadow-sm`} style={{ backgroundColor: BRAND }}>{label}</a>
      );
      const secondary = (label: string, to = href) => (
        <a href={to} className={`${base} bg-slate-100 hover:bg-slate-200`} style={{ color: NAVY }}>{label}</a>
      );
      let inner: React.ReactNode;
      if (variant === 'secondary') inner = secondary(p.text);
      else if (variant === 'outline') inner = <a href={href} className={`${base} border-2 bg-transparent`} style={{ borderColor: BRAND, color: BRAND }}>{p.text}</a>;
      else if (variant === 'link') inner = <a href={href} className="text-sm font-bold underline underline-offset-4" style={{ color: BRAND }}>{p.text} →</a>;
      else if (variant === 'pair') inner = <>{primary(p.text)}{secondary(p.secondaryCta, '#')}</>;
      else inner = primary(p.text);
      return <div className={`flex flex-wrap items-center gap-3 ${justifyCls}`}>{inner}</div>;
    }

    case 'el-badges':
      return (
        <div className={`flex flex-wrap gap-2 ${justifyCls}`}>
          {tags(p.body).map((t, i) => variant === 'outline'
            ? <span key={i} className="px-3 py-1 rounded-[var(--ds-radius-md)] border border-slate-300 text-xs font-semibold text-slate-600">{t}</span>
            : <span key={i} className="px-3 py-1 rounded-full text-xs font-bold text-[var(--ds-on-brand-primary,#fff)]" style={{ backgroundColor: BRAND }}>{t}</span>)}
        </div>
      );

    case 'el-image': {
      const ratio = variant === 'square' ? 'aspect-square max-w-md mx-auto' : variant === 'banner' ? 'aspect-[21/9]' : 'aspect-video';
      const src = safeUrl(p.src);
      return (
        <figure className="space-y-2">
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt={p.text || ''} className={`w-full ${ratio} object-cover rounded-[var(--ds-radius-lg)]`} />
          ) : (
            <div
              role="img"
              aria-label={p.text || 'Image placeholder'}
              className={`w-full ${ratio} rounded-[var(--ds-radius-lg)] flex items-center justify-center text-sm font-bold text-white`}
              style={{ background: `linear-gradient(135deg, ${NAVY}, ${BRAND})` }}
            >
              {p.text || 'Image'}
            </div>
          )}
          {p.subtitle && <figcaption className="text-xs text-slate-500 text-center">{p.subtitle}</figcaption>}
        </figure>
      );
    }

    case 'el-divider': {
      if (variant === 'spacer-sm') return <div className="h-6" aria-hidden />;
      if (variant === 'spacer-lg') return <div className="h-16" aria-hidden />;
      if (variant === 'labeled') {
        return (
          <div className="flex items-center gap-4" role="separator">
            <span className="flex-1 h-px bg-slate-200" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{p.text}</span>
            <span className="flex-1 h-px bg-slate-200" />
          </div>
        );
      }
      return <hr className={`border-t ${variant === 'dashed' ? 'border-dashed' : ''} border-slate-200`} />;
    }

    case 'el-card': {
      const href = safeUrl(p.href);
      return (
        <div
          className={`rounded-[var(--ds-radius-lg)] bg-white border border-slate-200 p-5 shadow-sm space-y-2 ${variant === 'accent' ? 'border-l-4' : ''}`}
          style={variant === 'accent' ? { borderLeftColor: BRAND } : undefined}
        >
          <h4 className="text-base font-bold" style={{ color: NAVY }}>{p.title}</h4>
          <p className="text-sm text-slate-600">{p.body}</p>
          {p.text && href && <a href={href} className="inline-block text-sm font-bold" style={{ color: BRAND }}>{p.text} →</a>}
        </div>
      );
    }

    case 'el-keyvalue': {
      const rows = lines(p.body).map((l) => {
        const i = l.indexOf(':');
        return i === -1 ? [l, ''] : [l.slice(0, i).trim(), l.slice(i + 1).trim()];
      });
      return (
        <div className="rounded-[var(--ds-radius-lg)] bg-white border border-slate-200 p-5 shadow-sm">
          {Title}
          {variant === 'grid' ? (
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {rows.map(([k, v], i) => (
                <div key={i} className="p-3 rounded-[var(--ds-radius-md)] bg-slate-50 border border-slate-100">
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{k}</dt>
                  <dd className="text-sm font-semibold text-slate-800 mt-0.5">{v}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <dl className="divide-y divide-slate-100">
              {rows.map(([k, v], i) => (
                <div key={i} className="flex justify-between gap-4 py-2 text-sm">
                  <dt className="text-slate-500">{k}</dt>
                  <dd className="font-semibold text-slate-800 text-right">{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      );
    }

    case 'el-table': {
      const rows = lines(p.body).map((l) => l.split(',').map((c) => c.trim()));
      const [head = [], ...body] = rows;
      const bordered = variant === 'bordered';
      const cell = bordered ? 'border border-slate-200' : '';
      return (
        <div className="rounded-[var(--ds-radius-lg)] bg-white border border-slate-200 p-5 shadow-sm">
          {Title}
          <div className="overflow-x-auto">
            <table className={`w-full text-left text-sm ${bordered ? 'border-collapse' : ''}`}>
              <thead>
                <tr className={`text-[11px] font-bold uppercase tracking-wider text-slate-400 ${bordered ? 'bg-slate-50' : 'border-b border-slate-200'}`}>
                  {head.map((h, i) => <th key={i} className={`py-2 px-3 ${cell}`}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {body.map((r, ri) => (
                  <tr key={ri} className={!bordered && ri % 2 ? 'bg-slate-50' : ''}>
                    {head.map((_, ci) => <td key={ci} className={`py-2 px-3 text-slate-700 ${cell}`}>{r[ci] || ''}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    case 'el-code': {
      const dark = variant !== 'light';
      return (
        <div className={`rounded-[var(--ds-radius-lg)] overflow-hidden border ${dark ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-50'}`}>
          {p.text && (
            <div className={`px-4 py-2 text-xs font-mono font-semibold border-b ${dark ? 'text-slate-400 border-slate-800' : 'text-slate-500 border-slate-200'}`}>{p.text}</div>
          )}
          <pre className={`px-4 py-3 text-xs md:text-sm leading-relaxed font-mono overflow-x-auto ${dark ? 'text-slate-100' : 'text-slate-800'}`}>
            <code>{p.body}</code>
          </pre>
        </div>
      );
    }

    default:
      return null;
  }
}
