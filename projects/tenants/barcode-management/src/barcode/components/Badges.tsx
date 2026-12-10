import { AssetStatus, HealthStatus } from "../lib/types";

const HEALTH_STYLES: Record<HealthStatus, string> = {
  Good: "bg-emerald-100 text-emerald-700 border-emerald-200",
  Fair: "bg-yellow-100 text-yellow-700 border-yellow-200",
  "Needs Attention": "bg-orange-100 text-orange-700 border-orange-200",
  Critical: "bg-red-100 text-red-700 border-red-200",
};

export function HealthBadge({ health }: { health: HealthStatus }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${HEALTH_STYLES[health]}`}
    >
      {health}
    </span>
  );
}

const STATUS_LABELS: Record<AssetStatus, string> = {
  Verified_Matched_Tagged: "Verified & Tagged",
  Verified_Matched_NonTaggable: "Verified (Non-Taggable)",
  Scrapped: "Scrapped",
  ZeroValue: "Zero Value",
  BuyBack: "Buy Back",
  UnmatchedExcess: "Unmatched Excess",
};

const STATUS_STYLES: Record<AssetStatus, string> = {
  Verified_Matched_Tagged: "bg-blue-100 text-blue-700 border-blue-200",
  Verified_Matched_NonTaggable: "bg-slate-100 text-slate-700 border-slate-200",
  Scrapped: "bg-red-100 text-red-700 border-red-200",
  ZeroValue: "bg-slate-100 text-slate-500 border-slate-200",
  BuyBack: "bg-purple-100 text-purple-700 border-purple-200",
  UnmatchedExcess: "bg-orange-100 text-orange-700 border-orange-200",
};

export function StatusBadge({ status }: { status: AssetStatus }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
