'use client';

import React, { useEffect, useState } from 'react';
import { cn } from '../utils/cn';

export type CarouselVariant =
  | 'card-slider'
  | 'hero-banner'
  | 'testimonial'
  | 'logo-marquee'
  | 'thumbnail-gallery';

export interface CarouselSlide {
  id?: string;
  title: string;
  subtitle?: string;
  badge?: string;
  ctaLabel?: string;
  author?: string;
  role?: string;
  accentColor?: string;
}

export interface CarouselProps {
  variant?: CarouselVariant;
  slides?: CarouselSlide[];
  autoPlay?: boolean;
  intervalMs?: number;
  className?: string;
  onSlideAction?: (slide: CarouselSlide, index: number) => void;
}

const DEFAULT_SLIDES: CarouselSlide[] = [
  {
    id: 'slide-1',
    badge: 'Featured',
    title: 'Unified Multi-Tenant Tokens',
    subtitle: 'Sync brand colors, typography, and spacing across every tenant workspace in real time.',
    ctaLabel: 'Explore Tokens',
    author: 'Alex Rivera',
    role: 'VP of Engineering'
  },
  {
    id: 'slide-2',
    badge: 'Architecture',
    title: 'Shared @enterprise/ds-ui Primitives',
    subtitle: 'Zero-drift React 19 & Next.js 15 components with built-in WCAG AA contrast.',
    ctaLabel: 'View Components',
    author: 'Priya Sharma',
    role: 'Head of Design'
  },
  {
    id: 'slide-3',
    badge: 'Automation',
    title: 'Visual Page & Layout Designer',
    subtitle: 'Compose headers, sidebars, footers, and landing sections with live preview.',
    ctaLabel: 'Open Designer',
    author: 'Marcus Chen',
    role: 'Staff Architect'
  }
];

export function Carousel({
  variant = 'card-slider',
  slides = DEFAULT_SLIDES,
  autoPlay = false,
  intervalMs = 4500,
  className,
  onSlideAction
}: CarouselProps) {
  const items = slides.length > 0 ? slides : DEFAULT_SLIDES;
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!autoPlay || items.length <= 1) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % items.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [autoPlay, intervalMs, items.length]);

  const prev = () => setActive((i) => (i - 1 + items.length) % items.length);
  const next = () => setActive((i) => (i + 1) % items.length);
  const current = items[active] || items[0];

  if (variant === 'hero-banner') {
    return (
      <div
        className={cn(
          'relative rounded-[var(--ds-radius-lg)] overflow-hidden text-white p-8 md:p-10 shadow-sm',
          className
        )}
        style={{ background: 'linear-gradient(135deg, var(--ds-brand-navy) 0%, var(--ds-brand-primary) 140%)' }}
      >
        <div className="max-w-2xl space-y-3">
          {current.badge && (
            <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/15 border border-white/25">
              {current.badge}
            </span>
          )}
          <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">{current.title}</h3>
          {current.subtitle && <p className="text-sm text-white/85">{current.subtitle}</p>}
          {current.ctaLabel && (
            <button
              type="button"
              onClick={() => onSlideAction?.(current, active)}
              className="mt-2 px-4 py-2 rounded-[var(--ds-radius-md)] text-xs font-bold bg-white text-[var(--ds-brand-navy)] hover:opacity-95 transition cursor-pointer"
            >
              {current.ctaLabel}
            </button>
          )}
        </div>
        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {items.map((s, idx) => (
              <button
                key={s.id || idx}
                type="button"
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setActive(idx)}
                className={cn(
                  'h-2 rounded-full transition-all cursor-pointer',
                  idx === active ? 'w-6 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
                )}
              />
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={prev} aria-label="Previous slide" className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-sm font-bold cursor-pointer">‹</button>
            <button type="button" onClick={next} aria-label="Next slide" className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-sm font-bold cursor-pointer">›</button>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'testimonial') {
    return (
      <div className={cn('rounded-[var(--ds-radius-lg)] bg-white border border-slate-200 p-6 md:p-8 shadow-sm space-y-5', className)}>
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Customer Story {active + 1} / {items.length}</span>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={prev} aria-label="Previous quote" className="w-7 h-7 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold cursor-pointer">‹</button>
            <button type="button" onClick={next} aria-label="Next quote" className="w-7 h-7 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold cursor-pointer">›</button>
          </div>
        </div>
        <blockquote className="text-base md:text-lg font-semibold text-[var(--ds-brand-navy)] leading-relaxed">
          &ldquo;{current.subtitle || current.title}&rdquo;
        </blockquote>
        <div className="flex items-center gap-3">
          <span className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ backgroundColor: 'var(--ds-brand-primary)' }}>
            {(current.author || current.title).slice(0, 2).toUpperCase()}
          </span>
          <div>
            <div className="text-xs font-bold text-[var(--ds-brand-navy)]">{current.author || current.title}</div>
            {current.role && <div className="text-[11px] text-slate-500">{current.role}</div>}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'logo-marquee') {
    return (
      <div className={cn('rounded-[var(--ds-radius-lg)] bg-white border border-slate-200 px-5 py-4 shadow-sm flex items-center justify-between gap-3', className)}>
        <button type="button" onClick={prev} aria-label="Previous logos" className="w-7 h-7 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold shrink-0 cursor-pointer">‹</button>
        <div className="flex flex-wrap items-center justify-center gap-2.5 flex-1">
          {items.map((s, idx) => (
            <button
              key={s.id || idx}
              type="button"
              onClick={() => setActive(idx)}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer',
                idx === active
                  ? 'text-white border-transparent'
                  : 'bg-slate-50 text-[var(--ds-brand-navy)] border-slate-200 hover:bg-slate-100'
              )}
              style={idx === active ? { backgroundColor: 'var(--ds-brand-primary)' } : undefined}
            >
              {s.title}
            </button>
          ))}
        </div>
        <button type="button" onClick={next} aria-label="Next logos" className="w-7 h-7 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold shrink-0 cursor-pointer">›</button>
      </div>
    );
  }

  if (variant === 'thumbnail-gallery') {
    return (
      <div className={cn('space-y-3', className)}>
        <div
          className="rounded-[var(--ds-radius-lg)] p-6 md:p-8 text-white min-h-[160px] flex flex-col justify-between"
          style={{ background: 'linear-gradient(135deg, var(--ds-brand-navy), var(--ds-brand-primary))' }}
        >
          <span className="text-[11px] font-bold uppercase tracking-wider text-white/75">{current.badge || `Slide ${active + 1}`}</span>
          <div>
            <h4 className="text-xl font-extrabold">{current.title}</h4>
            {current.subtitle && <p className="text-xs text-white/85 mt-1">{current.subtitle}</p>}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {items.map((s, idx) => (
            <button
              key={s.id || idx}
              type="button"
              onClick={() => setActive(idx)}
              className={cn(
                'p-2.5 rounded-[var(--ds-radius-md)] border text-left transition cursor-pointer',
                idx === active ? 'border-[var(--ds-brand-primary)] bg-emerald-50/40' : 'border-slate-200 bg-white hover:bg-slate-50'
              )}
            >
              <div className="text-xs font-bold text-[var(--ds-brand-navy)] truncate">{s.title}</div>
              <div className="text-[10.5px] text-slate-500 truncate">{s.badge || `Item ${idx + 1}`}</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Default: card-slider
  return (
    <div className={cn('space-y-3', className)}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-[var(--ds-brand-navy)]">Slide {active + 1} of {items.length}</span>
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={prev} aria-label="Previous" className="w-7 h-7 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer">‹</button>
          <button type="button" onClick={next} aria-label="Next" className="w-7 h-7 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer">›</button>
        </div>
      </div>
      <div className="rounded-[var(--ds-radius-lg)] bg-white border border-slate-200 p-5 shadow-sm space-y-2">
        {current.badge && (
          <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold text-white" style={{ backgroundColor: 'var(--ds-brand-primary)' }}>
            {current.badge}
          </span>
        )}
        <h4 className="text-base font-extrabold text-[var(--ds-brand-navy)]">{current.title}</h4>
        {current.subtitle && <p className="text-xs text-slate-600 leading-relaxed">{current.subtitle}</p>}
      </div>
    </div>
  );
}

export const CarouselHeroBanner = (props: Omit<CarouselProps, 'variant'>) => <Carousel variant="hero-banner" {...props} />;
export const CarouselCardSlider = (props: Omit<CarouselProps, 'variant'>) => <Carousel variant="card-slider" {...props} />;
export const CarouselTestimonial = (props: Omit<CarouselProps, 'variant'>) => <Carousel variant="testimonial" {...props} />;
export const CarouselLogoMarquee = (props: Omit<CarouselProps, 'variant'>) => <Carousel variant="logo-marquee" {...props} />;
export const CarouselThumbnailGallery = (props: Omit<CarouselProps, 'variant'>) => <Carousel variant="thumbnail-gallery" {...props} />;
