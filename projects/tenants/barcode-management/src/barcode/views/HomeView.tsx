"use client";

import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import PageHeader from "../components/PageHeader";
import { useStore } from "../lib/store";
import { PLANTS } from "../lib/mockData";
import { HealthStatus } from "../lib/types";
import { CheckCircle2, Clock3, ClipboardCheck, Tags } from "lucide-react";

const HEALTH_COLORS: Record<HealthStatus, string> = {
  Good: "#10b981",
  Fair: "#eab308",
  "Needs Attention": "#f97316",
  Critical: "#ef4444",
};

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  tone = "slate",
}: {
  label: string;
  value: string;
  sub?: string;
  icon: React.ComponentType<{ className?: string }>;
  tone?: "slate" | "emerald" | "orange" | "red" | "blue";
}) {
  const toneMap: Record<string, string> = {
    slate: "bg-slate-100 text-slate-600",
    emerald: "bg-emerald-100 text-emerald-600",
    orange: "bg-orange-100 text-orange-600",
    red: "bg-red-100 text-red-600",
    blue: "bg-blue-100 text-blue-600",
  };
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-start gap-3 min-w-0 overflow-hidden">
      <div className={`rounded-lg p-2.5 shrink-0 ${toneMap[tone]}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="min-w-0">
        <div className="text-xs text-slate-500 truncate">{label}</div>
        <div className="text-xl font-semibold text-slate-900 mt-0.5 break-words leading-tight">
          {value}
        </div>
        {sub && <div className="text-xs text-slate-400 mt-0.5 truncate">{sub}</div>}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { assets } = useStore();

  const stats = useMemo(() => {
    const tagged = assets.filter((a) => a.status === "Verified_Matched_Tagged").length;
    const pendingBarcode = assets.filter((a) => !a.stickerPrinted).length;
    const completedBarcode = assets.filter((a) => a.stickerPrinted).length;

    return {
      tagged,
      pendingBarcode,
      completedBarcode,
      total: assets.length,
    };
  }, [assets]);

  const plantHealthData = useMemo(() => {
    return PLANTS.map((plant) => {
      const plantAssets = assets.filter((a) => a.plantCode === plant.code);
      const row: Record<string, string | number> = { plant: plant.name };
      (["Good", "Fair", "Needs Attention", "Critical"] as HealthStatus[]).forEach((h) => {
        row[h] = plantAssets.filter((a) => a.health === h).length;
      });
      return row;
    });
  }, [assets]);

  const healthPieData = useMemo(() => {
    return (["Good", "Fair", "Needs Attention", "Critical"] as HealthStatus[]).map((h) => ({
      name: h,
      value: assets.filter((a) => a.health === h).length,
    }));
  }, [assets]);

  const summaryProgress = useMemo(() => {
    const total = stats.total || 1;
    return [
      { label: "Total Assets", value: stats.total, pct: 100, bar: "bg-blue-500" },
      { label: "Tagged Assets", value: stats.tagged, pct: Math.round((stats.tagged / total) * 100), bar: "bg-emerald-500" },
      { label: "Pending Barcode", value: stats.pendingBarcode, pct: Math.round((stats.pendingBarcode / total) * 100), bar: "bg-orange-500" },
      { label: "Completed Barcode", value: stats.completedBarcode, pct: Math.round((stats.completedBarcode / total) * 100), bar: "bg-slate-500" },
    ];
  }, [stats]);

  return (
    <div>
      <PageHeader
        title="Fixed Asset Health Dashboard"
        subtitle="Plant-wise and department-wise asset verification & maintenance overview"
      />
      <div className="p-4 sm:p-8 space-y-6 sm:space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard label="Total Assets" value={stats.total.toString()} icon={Tags} tone="blue" />
          <StatCard
            label="Tagged Assets"
            value={stats.tagged.toString()}
            sub={`${Math.round((stats.tagged / (stats.total || 1)) * 100)}% of total`}
            icon={CheckCircle2}
            tone="emerald"
          />
          <StatCard
            label="Pending barcode"
            value={stats.pendingBarcode.toString()}
            sub={`${Math.round((stats.pendingBarcode / (stats.total || 1)) * 100)}% pending`}
            icon={Clock3}
            tone="orange"
          />
          <StatCard
            label="Completed barcode"
            value={stats.completedBarcode.toString()}
            sub={`${Math.round((stats.completedBarcode / (stats.total || 1)) * 100)}% completed`}
            icon={ClipboardCheck}
            tone="slate"
          />
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Assets Overview</h2>
          <div className="space-y-4">
            {summaryProgress.map((row) => (
              <div key={row.label}>
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="text-sm font-medium text-slate-700">{row.label}</span>
                  <span className="text-sm text-slate-500">
                    {row.value}
                    <span className="text-slate-400"> ({row.pct}%)</span>
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${row.bar} transition-all`}
                    style={{ width: `${Math.min(row.pct, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-slate-700 mb-4">
              Asset Health by Plant
            </h2>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={plantHealthData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="plant" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
                <Tooltip />
                <Legend />
                {(["Good", "Fair", "Needs Attention", "Critical"] as HealthStatus[]).map((h) => (
                  <Bar key={h} dataKey={h} stackId="health" fill={HEALTH_COLORS[h]} />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h2 className="text-sm font-semibold text-slate-700 mb-4">
              Overall Health Distribution
            </h2>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={healthPieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={95}
                  paddingAngle={2}
                >
                  {healthPieData.map((entry) => (
                    <Cell key={entry.name} fill={HEALTH_COLORS[entry.name as HealthStatus]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
