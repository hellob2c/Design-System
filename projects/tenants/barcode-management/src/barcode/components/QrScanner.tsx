"use client";

import { useEffect, useRef, useState } from "react";

export default function QrScanner({
  onScan,
}: {
  onScan: (value: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!active) return;
    let scanner: import("html5-qrcode").Html5Qrcode | null = null;
    let stopped = false;

    (async () => {
      try {
        const { Html5Qrcode } = await import("html5-qrcode");
        if (!containerRef.current || stopped) return;
        scanner = new Html5Qrcode(containerRef.current.id);
        await scanner.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: 220 },
          (decodedText) => {
            onScan(decodedText);
          },
          () => {
            // ignore per-frame scan failures
          }
        );
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to access camera. Check permissions or use manual entry."
        );
      }
    })();

    return () => {
      stopped = true;
      if (scanner) {
        scanner.stop().catch(() => {});
      }
    };
  }, [active, onScan]);

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        id="qr-scanner-region"
        ref={containerRef}
        className="w-full max-w-sm aspect-square bg-slate-900 rounded-xl overflow-hidden flex items-center justify-center"
      >
        {!active && (
          <span className="text-slate-400 text-sm">Camera preview will appear here</span>
        )}
      </div>
      {error && <p className="text-xs text-red-500 text-center max-w-sm">{error}</p>}
      <button
        onClick={() => setActive((a) => !a)}
        className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-50"
      >
        {active ? "Stop Camera" : "Start Camera Scanner"}
      </button>
    </div>
  );
}
