"use client";

import { useCallback, useState } from "react";
import PageHeader from "../components/PageHeader";
import QrScanner from "../components/QrScanner";
import { useStore } from "../lib/store";
import { HealthBadge, StatusBadge } from "../components/Badges";
import { formatDate, formatINR } from "../lib/utils";
import Link from "next/link";
import { CheckCircle2, Search, XCircle } from "lucide-react";
import { MaintenanceRecord } from "../lib/types";

export default function ScanPage() {
  const { findByBarcode, addMaintenanceRecord } = useStore();
  const [manualCode, setManualCode] = useState("");
  const [lookupCode, setLookupCode] = useState<string | null>(null);
  const [maintDate, setMaintDate] = useState(new Date().toISOString().slice(0, 10));
  const [maintNextDue, setMaintNextDue] = useState("");
  const [maintNotes, setMaintNotes] = useState("");
  const [logged, setLogged] = useState(false);

  const asset = lookupCode ? findByBarcode(lookupCode) : undefined;

  const handleScan = useCallback((value: string) => {
    setLookupCode(value.trim());
    setLogged(false);
  }, []);

  function handleManualLookup(e: React.FormEvent) {
    e.preventDefault();
    setLookupCode(manualCode.trim());
    setLogged(false);
  }

  function handleLogMaintenance() {
    if (!asset || !maintNextDue) return;
    const record: MaintenanceRecord = {
      id: `M-${Date.now()}`,
      date: maintDate,
      performedBy: "Scanner User",
      notes: maintNotes || "Maintenance logged via barcode scan.",
      nextDueDate: maintNextDue,
    };
    addMaintenanceRecord(asset.id, record);
    setLogged(true);
    setMaintNotes("");
  }

  return (
    <div>
      <PageHeader
        title="Scan Asset"
        subtitle="Use a barcode/QR scanner (or camera) to identify an asset and log maintenance"
      />
      <div className="p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
          <QrScanner onScan={handleScan} />
          <form onSubmit={handleManualLookup} className="flex gap-2">
            <input
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value)}
              placeholder="Or type barcode manually, e.g. RGMAINTMACH000001"
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono text-slate-900 bg-white"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 text-white px-4 py-2 text-sm font-medium hover:bg-slate-800"
            >
              <Search className="w-4 h-4" />
              Lookup
            </button>
          </form>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          {!lookupCode && (
            <p className="text-sm text-slate-400">
              Scan a QR sticker or enter a barcode to view asset details.
            </p>
          )}
          {lookupCode && !asset && (
            <div className="flex items-center gap-2 text-red-600 text-sm">
              <XCircle className="w-5 h-5" />
              No asset found for barcode &ldquo;{lookupCode}&rdquo;.
            </div>
          )}
          {asset && (
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{asset.name}</h3>
                  <p className="text-xs text-slate-500 font-mono">{asset.barcode}</p>
                </div>
                <div className="flex gap-2">
                  <HealthBadge health={asset.health} />
                  <StatusBadge status={asset.status} />
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-slate-400 text-xs">SAP Asset No.</dt>
                  <dd className="text-slate-900">{asset.sapAssetNo}</dd>
                </div>
                <div>
                  <dt className="text-slate-400 text-xs">Custodian</dt>
                  <dd className="text-slate-900">{asset.custodian}</dd>
                </div>
                <div>
                  <dt className="text-slate-400 text-xs">Location</dt>
                  <dd className="text-slate-900">{asset.location}</dd>
                </div>
                <div>
                  <dt className="text-slate-400 text-xs">WDV</dt>
                  <dd className="text-slate-900">{formatINR(asset.wdv)}</dd>
                </div>
                <div>
                  <dt className="text-slate-400 text-xs">Last Maintenance</dt>
                  <dd className="text-slate-900">{formatDate(asset.lastMaintenanceDate)}</dd>
                </div>
                <div>
                  <dt className="text-slate-400 text-xs">Next Maintenance Due</dt>
                  <dd className="text-slate-900">{formatDate(asset.nextMaintenanceDate)}</dd>
                </div>
              </dl>

              <Link
                href={`/assets/${asset.id}`}
                className="text-sm text-orange-600 font-medium hover:underline"
              >
                View full asset history &rarr;
              </Link>

              <div className="border-t border-slate-100 pt-4 space-y-3">
                <h4 className="text-sm font-semibold text-slate-700">Log Maintenance</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">Maintenance Date</label>
                    <input
                      type="date"
                      value={maintDate}
                      onChange={(e) => setMaintDate(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">Next Due Date</label>
                    <input
                      type="date"
                      value={maintNextDue}
                      onChange={(e) => setMaintNextDue(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white"
                    />
                  </div>
                </div>
                <textarea
                  value={maintNotes}
                  onChange={(e) => setMaintNotes(e.target.value)}
                  placeholder="Notes / observations"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white"
                  rows={2}
                />
                <button
                  onClick={handleLogMaintenance}
                  disabled={!maintNextDue}
                  className="inline-flex items-center gap-2 rounded-lg bg-orange-500 text-white px-4 py-2 text-sm font-medium disabled:opacity-40 hover:bg-orange-600"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Save Maintenance Record
                </button>
                {logged && (
                  <p className="text-xs text-emerald-600">Maintenance record saved.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
