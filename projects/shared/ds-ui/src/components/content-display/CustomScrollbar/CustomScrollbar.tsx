'use client';

import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { usePathname } from 'next/navigation';
const useSmoothScroll = (): any => null;
const resolveWorkspaceForRoute = (_p?: string | null): any => null;
import styles from './CustomScrollbar.module.css';

export function CustomScrollbar() {
  const lenis = useSmoothScroll();
  const pathname = usePathname();
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const thumbHeightRef = useRef(60);

  const dragStartYRef = useRef(0);
  const dragStartScrollRef = useRef(0);

  // Derive theme colors based on active route / workspace
  const scrollbarThemeStyle = useMemo(() => {
    try {
      const isTalentManagement = pathname?.startsWith('/talent-management');
      const ws = resolveWorkspaceForRoute(pathname || '/');
      const primary = isTalentManagement ? '#0d2847' : (ws?.theme?.primary || '#f47920');
      const primaryHover = isTalentManagement ? '#12365e' : (ws?.theme?.primaryHover || '#ea580c');
      const primaryActive = isTalentManagement ? '#081c33' : '#d96510';

      return {
        '--scrollbar-thumb-color': primary,
        '--scrollbar-thumb-hover': primaryHover,
        '--scrollbar-thumb-active': primaryActive,
        '--scrollbar-thumb-shadow': `0 2px 8px ${isTalentManagement ? 'rgba(13, 40, 71, 0.45)' : `${primary}66`}`,
      } as React.CSSProperties;
    } catch {
      return {} as React.CSSProperties;
    }
  }, [pathname]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Recalculate thumb height based on document and viewport height
  const updateMetrics = useCallback(() => {
    if (typeof window === 'undefined' || !thumbRef.current || !trackRef.current || window.innerWidth <= 768) return;
    const scrollHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight,
      document.documentElement.offsetHeight,
      document.body.offsetHeight
    );
    const clientHeight = window.innerHeight;
    if (scrollHeight <= clientHeight + 5) {
      trackRef.current.style.display = 'none';
      thumbHeightRef.current = 0;
      return;
    }
    trackRef.current.style.display = 'block';
    const ratio = clientHeight / scrollHeight;
    const computedHeight = Math.max(48, Math.min(240, ratio * clientHeight));
    thumbHeightRef.current = computedHeight;
    thumbRef.current.style.height = `${computedHeight}px`;
  }, []);

  // Update thumb translation position based on current scroll progress
  const updateThumbPosition = useCallback((currentScroll: number) => {
    if (!thumbRef.current || typeof window === 'undefined') return;
    const clientHeight = window.innerHeight;
    const scrollHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    );
    const maxScroll = Math.max(1, scrollHeight - clientHeight);
    const progress = Math.max(0, Math.min(1, currentScroll / maxScroll));
    const availableTrack = clientHeight - thumbHeightRef.current;
    const thumbY = progress * availableTrack;

    thumbRef.current.style.transform = `translate3d(0, ${thumbY}px, 0)`;
  }, []);

  useEffect(() => {
    updateMetrics();
    window.addEventListener('resize', updateMetrics);

    // Initial position
    updateThumbPosition(window.scrollY);

    // Observe document body size changes (e.g. dynamic content loading)
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && document.body) {
      resizeObserver = new ResizeObserver(() => {
        updateMetrics();
        updateThumbPosition(window.scrollY);
      });
      resizeObserver.observe(document.body);
    }

    // Mutation observer for changes in DOM elements
    let mutationObserver: MutationObserver | null = null;
    if (typeof MutationObserver !== 'undefined' && document.body) {
      mutationObserver = new MutationObserver(() => {
        updateMetrics();
        updateThumbPosition(window.scrollY);
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      window.removeEventListener('resize', updateMetrics);
      if (resizeObserver) resizeObserver.disconnect();
      if (mutationObserver) mutationObserver.disconnect();
    };
  }, [updateMetrics, updateThumbPosition, pathname]);

  // Sync with Lenis or native scroll
  useEffect(() => {
    if (lenis) {
      const unsubscribe = lenis.on('scroll', (e: { scroll: number }) => {
        updateThumbPosition(e.scroll);
      });

      return () => {
        if (typeof unsubscribe === 'function') unsubscribe();
      };
    } else {
      const handleNativeScroll = () => {
        updateThumbPosition(window.scrollY);
      };
      window.addEventListener('scroll', handleNativeScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleNativeScroll);
    }
  }, [lenis, updateThumbPosition]);

  // Handle pointer interactions on thumb (dragging)
  const handleThumbPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    setIsDragging(true);
    dragStartYRef.current = e.clientY;
    dragStartScrollRef.current = window.scrollY;

    const thumbElement = e.currentTarget;
    thumbElement.setPointerCapture(e.pointerId);

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const deltaY = moveEvent.clientY - dragStartYRef.current;
      const clientHeight = window.innerHeight;
      const availableTrack = clientHeight - thumbHeightRef.current;
      if (availableTrack <= 0) return;

      const scrollHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      );
      const maxScroll = Math.max(1, scrollHeight - clientHeight);

      const deltaProgress = deltaY / availableTrack;
      const targetScroll = Math.max(
        0,
        Math.min(maxScroll, dragStartScrollRef.current + deltaProgress * maxScroll)
      );

      const activeLenis =
        lenis ||
        (window as unknown as {
          lenis?: { scrollTo: (y: number, opts?: Record<string, unknown>) => void };
        }).lenis;
      if (activeLenis) {
        // Smoothly glide towards the target scroll during drag
        activeLenis.scrollTo(targetScroll, { duration: 0.6, immediate: false });
      } else {
        window.scrollTo({ top: targetScroll, behavior: 'auto' });
      }
    };

    const handlePointerUp = (upEvent: PointerEvent) => {
      try {
        thumbElement.releasePointerCapture(upEvent.pointerId);
      } catch {
        // Pointer capture might already be released
      }
      setIsDragging(false);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
  };

  // Handle track click (jump to position smoothly)
  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) return;
    const clientHeight = window.innerHeight;
    const scrollHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight
    );
    const maxScroll = Math.max(1, scrollHeight - clientHeight);

    const clickProgress = Math.max(0, Math.min(1, e.clientY / clientHeight));
    const targetScroll = clickProgress * maxScroll;

    const activeLenis =
      lenis ||
      (window as unknown as {
        lenis?: { scrollTo: (y: number, opts?: Record<string, unknown>) => void };
      }).lenis;
    if (activeLenis) {
      activeLenis.scrollTo(targetScroll, { duration: 1.8 });
    } else {
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  };

  if (isMobile) {
    return null;
  }

  return (
    <div
      ref={trackRef}
      className={`${styles.scrollbarTrack} ${isDragging ? styles.isDragging : ''}`}
      style={scrollbarThemeStyle}
      onPointerDown={handleTrackPointerDown}
      aria-hidden="true"
    >
      <div
        ref={thumbRef}
        className={styles.scrollbarThumb}
        onPointerDown={handleThumbPointerDown}
      />
    </div>
  );
}
