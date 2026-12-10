"use client";

import { useParams, useRouter } from "next/navigation";
import { QRCodeSVG } from "qrcode.react";
import PageHeader from "../components/PageHeader";
import { useStore } from "../lib/store";
import { HealthBadge, StatusBadge } from "../components/Badges";
import { formatDate, formatINR } from "../lib/utils";
import { PLANTS, DEPARTMENTS, CATEGORIES } from "../lib/mockData";
import { ArrowLeft } from "lucide-react";

export default function AssetDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { assets, updateAsset } = useStore();
  const asset = assets.find((a) => a.id === params.id);

  if (!asset) {
    return (
      <div className="p-4 sm:p-8">
        <p className="text-slate-500">Asset not found.</p>
        <button onClick={() => router.push("/assets")} className="mt-3 text-orange-600 text-sm">
          &larr; Back to Asset Register
        </button>
      </div>
    );
  }

  const plant = PLANTS.find((p) => p.code === asset.plantCode);
  const dept = DEPARTMENTS.find(
    (d) => d.code === asset.departmentCode && d.plantCode === asset.plantCode
  );
  const category = CATEGORIES.find((c) => c.code === asset.categoryCode);

  const handlePrintSticker = () => {
    updateAsset(asset.id, { stickerPrinted: true, printedOn: new Date().toISOString() });
    window.print();
  };

  const qrCodeData = JSON.stringify({
    Status: asset.status || "Pending",
    CompanyCode: asset.companyCode || "9000",
    AssetId: asset.sapAssetNo || "N/A",
    SubAssetId: asset.subAssetId || "0000",
    AssetClass: asset.categoryCode || "00022000",
    AcquisitionDate: asset.taggedOn || asset.lastMaintenanceDate || "0000-00-00",
    Quantity: Number(asset.quantity || 0).toFixed(3),
    Location: asset.location || "N/A",
    AcquisitionCost: Number(asset.grossValue || 0).toFixed(2),
    CostCenter: asset.departmentCode || "P61561102",
    SBU: asset.sbu || "6600",
    WDV: Number(asset.wdv || 0).toFixed(2),
    ADL2: asset.description || asset.name,
    WDVDate: asset.nextMaintenanceDate || "0000-00-00",
    FiscalYear: new Date().getFullYear(),
    CompanyName: asset.companyName || "Jindal Steel Limited",
    DiscardDate: asset.discardDate || "0000-00-00",
  });

  return (
    <div>
      <PageHeader
        title={asset.name}
        subtitle={`${plant?.name ?? asset.plantCode} · ${dept?.name ?? asset.departmentCode} · ${category?.name ?? asset.categoryCode
          }`}
        actions={
          <button
            onClick={() => router.push("/assets")}
            className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
        }
      />
      <div className="p-4 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex gap-2">
                <HealthBadge health={asset.health} />
                <StatusBadge status={asset.status} />
              </div>
              <select
                value={asset.health}
                onChange={(e) =>
                  updateAsset(asset.id, { health: e.target.value as typeof asset.health })
                }
                className="text-xs rounded-lg border border-slate-300 px-2 py-1 text-slate-900 bg-white"
              >
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
                <option value="Needs Attention">Needs Attention</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
              <Field label="Barcode" value={asset.barcode} mono />
              <Field label="SAP Asset No." value={asset.sapAssetNo} />
              <Field label="Company Code" value={asset.companyCode} />

              <Field label="Make / Model" value={[asset.make, asset.model].filter(Boolean).join(" / ") || "-"} />
              <Field label="Serial No." value={asset.serialNo ?? "-"} />
              <Field label="Custodian" value={asset.custodian} />
              <Field label="Location" value={asset.location} />
              <Field label="Gross Value" value={formatINR(asset.grossValue)} />
              <Field label="WDV" value={formatINR(asset.wdv)} />
              <Field label="Tagged On" value={formatDate(asset.taggedOn)} />
            </dl>
          </div>

        </div>

        <div id="sticker-print-area" className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col items-center gap-4 h-fit">
          <QRCodeSVG value={qrCodeData} size={140} />
          <div className="text-center">
            <div className="font-mono text-sm">{asset.barcode}</div>
            <div className="text-xs text-slate-400 mt-1">
              {asset.stickerPrinted
                ? `Sticker printed${asset.printedOn ? ` on ${formatDate(asset.printedOn)}` : ""}`
                : "Sticker not yet printed"}
            </div>
          </div>
          <button
            onClick={handlePrintSticker}
            className="print:hidden w-full rounded-lg bg-orange-600 text-white text-sm font-medium py-2 hover:bg-orange-700"
          >
            Print Sticker
          </button>
          <div className="print:hidden w-full border-t border-slate-100 pt-4 text-sm space-y-2">
            <Row label="Last Maintenance" value={formatDate(asset.lastMaintenanceDate)} />
            <Row label="Next Due" value={formatDate(asset.nextMaintenanceDate)} />
          </div>
        </div>
      </div>
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #sticker-print-area,
          #sticker-print-area * {
            visibility: visible;
          }
          #sticker-print-area {
            position: fixed;
            inset: 0;
            display: flex !important;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            border: none !important;
          }
          #sticker-print-area svg {
            width: 320px !important;
            height: 320px !important;
          }
          #sticker-print-area .font-mono {
            font-size: 1.5rem !important;
          }
        }
      `}</style>
    </div>
  );
}

function Field({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <dt className="text-xs text-slate-400">{label}</dt>
      <dd className={mono ? "font-mono" : ""}>{value}</dd>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-slate-400">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
