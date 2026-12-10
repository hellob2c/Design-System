'use client';

import React, { useCallback, useEffect, useState } from 'react';

const WB_URL = 'http://127.0.0.1:3777';

export function WorkbenchHotkeyOverlay() {
  const [open, setOpen] = useState(false);
  const [offlineHint, setOfflineHint] = useState(false);

  const toggle = useCallback(async () => {
    if (open) {
      setOpen(false);
      return;
    }
    const host = window.location.hostname;
    if (host !== '127.0.0.1' && host !== 'localhost') return;

    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 900);
      const res = await fetch(`${WB_URL}/api/workbench/state`, { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error('offline');
      setOpen(true);
    } catch {
      setOfflineHint(true);
      setTimeout(() => setOfflineHint(false), 2600);
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && !e.ctrlKey && !e.metaKey && (e.code === 'KeyT' || e.key.toLowerCase() === 't')) {
        e.preventDefault();
        toggle();
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    const onMessage = (e: MessageEvent) => {
      if (e.origin === WB_URL && e.data?.type === 'WB_CLOSE_MODAL') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('message', onMessage);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('message', onMessage);
    };
  }, [open, toggle]);

  return (
    <>
      {offlineHint && (
        <div className="fixed bottom-5 right-5 z-[9999] bg-[#0d2847] text-white px-4 py-2.5 rounded-xl shadow-lg text-xs font-semibold border-l-4 border-amber-400">
          Local Workbench (:3777) is offline
        </div>
      )}
      {open && (
        <div
          className="fixed inset-0 z-[9999] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-[1280px] h-[86vh] bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-2.5 bg-[#0d2847] text-white flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2 text-xs font-bold">
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono">Alt+T</span>
                <span>Private Workbench Console</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={WB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-xs font-semibold text-white"
                >
                  Open Full Tab ↗
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer"
                >
                  Close (Esc)
                </button>
              </div>
            </div>
            <iframe
              src={`${WB_URL}/?embed=1`}
              className="w-full flex-1 border-0 bg-[#f3f6fa]"
              title="Private Workbench Console"
            />
          </div>
        </div>
      )}
    </>
  );
}
