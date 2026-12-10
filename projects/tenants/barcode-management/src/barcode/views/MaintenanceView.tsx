"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import PageHeader from "../components/PageHeader";
import { useStore } from "../lib/store";
import { PLANTS, DEPARTMENTS } from "../lib/mockData";
import { formatDate, daysUntil } from "../lib/utils";
import { HealthBadge } from "../components/Badges";

type Bucket = "overdue" | "due-soon" | "scheduled" | "none";

function bucketOf(nextDue: string | null): Bucket {
  if (!nextDue) return "none";
  const d = daysUntil(nextDue);
  if (d === null) return "none";
  if (d < 0) return "overdue";
  if (d <= 14) return "due-soon";
  return "scheduled";
}

const BUCKET_LABEL: Record<Bucket, string> = {
  overdue: "Overdue",
  "due-soon": "Due within 14 days",
  scheduled: "Scheduled",
  none: "Not scheduled",
};

const BUCKET_STYLE: Record<Bucket, string> = {
  overdue: "bg-red-100 text-red-700 border-red-200",
  "due-soon": "bg-orange-100 text-orange-700 border-orange-200",
  scheduled: "bg-emerald-100 text-emerald-700 border-emerald-200",
  none: "bg-slate-100 text-slate-500 border-slate-200",
};

export default function MaintenancePage() {
  const { assets } = useStore();
  const [plantFilter, setPlantFilter] = useState("ALL");
  const [bucketFilter, setBucketFilter] = useState<Bucket | "ALL">("ALL");

  const rows = useMemo(() => {
    return assets
      .filter((a) => a.nextMaintenanceDate !== null)
      .filter((a) => plantFilter === "ALL" || a.plantCode === plantFilter)
      .map((a) => ({ asset: a, bucket: bucketOf(a.nextMaintenanceDate) }))
      .filter((r) => bucketFilter === "ALL" || r.bucket === bucketFilter)
      .sort((a, b) => {
        const da = daysUntil(a.asset.nextMaintenanceDate) ?? 9999;
        const db = daysUntil(b.asset.nextMaintenanceDate) ?? 9999;
        return da - db;
      });
  }, [assets, plantFilter, bucketFilter]);

  const counts = useMemo(() => {
    const c: Record<Bucket, number> = { overdue: 0, "due-soon": 0, scheduled: 0, none: 0 };
    assets.forEach((a) => {
      c[bucketOf(a.nextMaintenanceDate)]++;
    });
    return c;
  }, [assets]);

  return (
    <div>
      <PageHeader
        title="Maintenance Schedule"
        subtitle="Track last maintenance and upcoming due dates across all assets"
      />
      <div className="p-4 sm:p-8 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {(["overdue", "due-soon", "scheduled", "none"] as Bucket[]).map((b) => (
            <button
              key={b}
              onClick={() => setBucketFilter(bucketFilter === b ? "ALL" : b)}
              className={`text-left rounded-xl border p-4 transition ${
                bucketFilter === b ? "ring-2 ring-orange-400" : ""
              } ${BUCKET_STYLE[b]}`}
            >
              <div className="text-2xl font-semibold">{counts[b]}</div>
              <div className="text-xs mt-1">{BUCKET_LABEL[b]}</div>
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap gap-3">
          <select
            value={plantFilter}
            onChange={(e) => setPlantFilter(e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 bg-white"
          >
            <option value="ALL">All Plants</option>
            {PLANTS.map((p) => (
              <option key={p.code} value={p.code}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto max-h-[65vh]">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase sticky top-0">
                <tr>
                  <th className="text-left px-5 py-3">Asset</th>
                  <th className="text-left px-5 py-3">Plant / Department</th>
                  <th className="text-left px-5 py-3">Health</th>
                  <th className="text-left px-5 py-3">Last Maintenance</th>
                  <th className="text-left px-5 py-3">Next Due</th>
                  <th className="text-left px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {rows.map(({ asset, bucket }) => {
                  const plant = PLANTS.find((p) => p.code === asset.plantCode);
                  const dept = DEPARTMENTS.find(
                    (d) => d.code === asset.departmentCode && d.plantCode === asset.plantCode
                  );
                  return (
                    <tr key={asset.id} className="hover:bg-slate-50">
                      <td className="px-5 py-3">
                        <Link
                          href={`/assets/${asset.id}`}
                          className="font-medium text-orange-600 hover:underline"
                        >
                          {asset.name}
                        </Link>
                        <div className="text-xs text-slate-400 font-mono">{asset.barcode}</div>
                      </td>
                      <td className="px-5 py-3">
                        {plant?.name} / {dept?.name}
                      </td>
                      <td className="px-5 py-3">
                        <HealthBadge health={asset.health} />
                      </td>
                      <td className="px-5 py-3 text-slate-900">{formatDate(asset.lastMaintenanceDate)}</td>
                      <td className="px-5 py-3 text-slate-900">{formatDate(asset.nextMaintenanceDate)}</td>
                      <td className="px-5 py-3">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${BUCKET_STYLE[bucket]}`}
                        >
                          {BUCKET_LABEL[bucket]}
                        </span>
                      </td>
                    </tr>
                  );
                })}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-10 text-slate-400">
                      No assets match the current filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
