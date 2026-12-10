"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { Download, X } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { useStore } from "../lib/store";

const PAGE_SIZE = 10;

const CSV_COLUMNS = [
  "CompanyCode",
  "AssetId",
  "SubAssetId",
  "AssetClass",
  "AcquisitionDate",
  "Quantity",
  "Location",
  "AcquisitionCost",
  "CostCenter",
  "SBU",
  "WDV",
  "ADL2",
  "WDVDate",
  "FiscalYear",
  "companyName",
  "DiscardDate",
  "Status",
] as const;

function toCsvValue(value: unknown) {
  const str = String(value ?? "");
  return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
}

function downloadCsv(filename: string, rows: Record<(typeof CSV_COLUMNS)[number], unknown>[]) {
  const header = CSV_COLUMNS.join(",");
  const body = rows
    .map((row) => CSV_COLUMNS.map((col) => toCsvValue(row[col])).join(","))
    .join("\n");
  const blob = new Blob([header + "\n" + body], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export default function AssetsPage() {
  const { assets } = useStore();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [qrAsset, setQrAsset] = useState<(typeof assets)[number] | null>(null);

  const filtered = useMemo(() => {
    return assets.filter((a) => {
      if (search) {
        const q = search.toLowerCase();
        if (!a.barcode.toLowerCase().includes(q) && !a.sapAssetNo.toLowerCase().includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [assets, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  useEffect(() => {
    setPage(1);
  }, [search]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const paged = useMemo(
    () => filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filtered, page]
  );

  const registerRows = useMemo(
    () =>
      paged.map((a) => ({
        id: a.id,
        asset: a,
        companyCode: a.companyCode || "9000",
        assetId: a.sapAssetNo || "N/A",
        subAssetId: "0000",
        assetClass: a.categoryCode || "00022000",
        acquisitionDate: a.lastMaintenanceDate || "0000-00-00",
        quantity: `${Number(a.quantity || 0).toFixed(3)} `,
        location: String(a.location || "N/A"),
        acquisitionCost: Number(a.grossValue || 0).toFixed(2),
        costCenter: a.departmentCode || "P61561102",
        sbu: "6600",
        wdv: Number(a.wdv || 0).toFixed(2),
        adl2: a.description || a.name,
        wdvDate: a.nextMaintenanceDate || "0000-00-00",
        fiscalYear: new Date().getFullYear(),
        companyName: "",
        discardDate: "0000-00-00",
        status: "Pending",
      })),
    [paged]
  );

  function handleExportCsv() {
    const rows = filtered.map((a) => ({
      CompanyCode: a.companyCode || "9000",
      AssetId: a.sapAssetNo || "N/A",
      SubAssetId: "0000",
      AssetClass: a.categoryCode || "00022000",
      AcquisitionDate: a.lastMaintenanceDate || "0000-00-00",
      Quantity: Number(a.quantity || 0).toFixed(3),
      Location: String(a.location || "N/A"),
      AcquisitionCost: Number(a.grossValue || 0).toFixed(2),
      CostCenter: a.departmentCode || "P61561102",
      SBU: "6600",
      WDV: Number(a.wdv || 0).toFixed(2),
      ADL2: a.description || a.name,
      WDVDate: a.nextMaintenanceDate || "0000-00-00",
      FiscalYear: new Date().getFullYear(),
      companyName: "",
      DiscardDate: "0000-00-00",
      Status: "Pending",
    }));
    downloadCsv(`asset-register-${new Date().toISOString().slice(0, 10)}.csv`, rows);
  }

  return (
    <div>
      <PageHeader
        breadcrumb={[{ label: "Dashboard", href: "/" }, { label: "Asset Register" }]}
        actions={
          <>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by barcode or SAP no..."
              className="w-full sm:w-72 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 bg-white"
            />
            <button
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              Download Report
            </button>
          </>
        }
      />
      <div className="p-4 sm:p-8 space-y-4">
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto max-h-[65vh]">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase sticky top-0">
                <tr>
                  <th className="text-left px-3 py-3">Action</th>
                  <th className="text-left px-3 py-3">Status</th>
                  <th className="text-left px-3 py-3">CompanyCode</th>
                  <th className="text-left px-3 py-3">AssetId</th>
                  <th className="text-left px-3 py-3">SubAssetId</th>
                  <th className="text-left px-3 py-3">AssetClass</th>
                  <th className="text-left px-3 py-3">AcquisitionDate</th>
                  <th className="text-left px-3 py-3">Quantity</th>
                  <th className="text-left px-3 py-3">Location</th>
                  <th className="text-left px-3 py-3">AcquisitionCost</th>
                  <th className="text-left px-3 py-3">CostCenter</th>
                  <th className="text-left px-3 py-3">SBU</th>
                  <th className="text-left px-3 py-3">WDV</th>
                  <th className="text-left px-3 py-3">ADL2</th>
                  <th className="text-left px-3 py-3">WDVDate</th>
                  <th className="text-left px-3 py-3">FiscalYear</th>
                  <th className="text-left px-3 py-3">companyName</th>
                  <th className="text-left px-3 py-3">DiscardDate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {registerRows.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50 align-top">
                    <td className="px-3 py-3 whitespace-nowrap">
                      <div className="flex flex-col gap-1">
                        <button
                          onClick={() => setQrAsset(row.asset)}
                          className="text-left text-blue-600 hover:underline"
                        >
                          Barcode generate
                        </button>
                        <Link href={`/assets/${row.id}`} className="text-orange-600 hover:underline">
                          View
                        </Link>
                      </div>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      <span className="inline-flex rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700">
                        {row.status}
                      </span>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">{row.companyCode}</td>
                    <td className="px-3 py-3 whitespace-nowrap font-mono text-xs">{row.assetId}</td>
                    <td className="px-3 py-3 whitespace-nowrap">{row.subAssetId}</td>
                    <td className="px-3 py-3 whitespace-nowrap">{row.assetClass}</td>
                    <td className="px-3 py-3 whitespace-nowrap">{row.acquisitionDate}</td>
                    <td className="px-3 py-3 whitespace-nowrap">{row.quantity}</td>
                    <td className="px-3 py-3 whitespace-nowrap">{row.location}</td>
                    <td className="px-3 py-3 whitespace-nowrap">{row.acquisitionCost}</td>
                    <td className="px-3 py-3 whitespace-nowrap">{row.costCenter}</td>
                    <td className="px-3 py-3 whitespace-nowrap">{row.sbu}</td>
                    <td className="px-3 py-3 whitespace-nowrap">{row.wdv}</td>
                    <td className="px-3 py-3 min-w-[180px]">{row.adl2}</td>
                    <td className="px-3 py-3 whitespace-nowrap">{row.wdvDate}</td>
                    <td className="px-3 py-3 whitespace-nowrap">{row.fiscalYear}</td>
                    <td className="px-3 py-3 whitespace-nowrap">{row.companyName}</td>
                    <td className="px-3 py-3 whitespace-nowrap">{row.discardDate}</td>
                  </tr>
                ))}
                {registerRows.length === 0 && (
                  <tr>
                    <td colSpan={18} className="text-center py-10 text-slate-400">
                      No assets match the current filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3">
            <span className="text-xs text-slate-500">
              Showing {filtered.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}
              {"–"}
              {Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 disabled:opacity-40 hover:bg-slate-50"
              >
                Previous
              </button>
              <span className="text-xs text-slate-500">
                Page {page} of {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-600 disabled:opacity-40 hover:bg-slate-50"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {qrAsset && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setQrAsset(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-slate-800">Barcode / QR Code</h2>
                <p className="text-xs text-slate-500 mt-0.5">{qrAsset.name}</p>
              </div>
              <button
                onClick={() => setQrAsset(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 flex flex-col items-center gap-3 rounded-lg border border-slate-200 p-5">
             <QRCodeSVG
  value={JSON.stringify({
    Status: "Pending",
    CompanyCode: qrAsset.companyCode || "9000",
    AssetId: qrAsset.sapAssetNo || "N/A",
    SubAssetId: "0000",
    AssetClass: qrAsset.categoryCode || "00022000",
    AcquisitionDate: qrAsset.lastMaintenanceDate || "0000-00-00",
    Quantity: Number(qrAsset.quantity || 0).toFixed(3),
    Location: qrAsset.location || "N/A",
    AcquisitionCost: Number(qrAsset.grossValue || 0).toFixed(2),
    CostCenter: qrAsset.departmentCode || "P61561102",
    SBU: "6600",
    WDV: Number(qrAsset.wdv || 0).toFixed(2),
    ADL2: qrAsset.description || qrAsset.name,
    WDVDate: qrAsset.nextMaintenanceDate || "0000-00-00",
    FiscalYear: new Date().getFullYear(),
    CompanyName: "Jindal Steel Limited",
    DiscardDate: "0000-00-00",
  })}
  size={140}
/>
              <div className="text-center">
                <div className="text-sm font-semibold text-slate-800">Jindal Steel Limited</div>
                <div className="font-mono text-sm tracking-wide text-slate-700 mt-1">
                  {qrAsset.barcode}
                </div>
              </div>
            </div>

            <dl className="mt-4 space-y-1.5 text-xs">
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">SAP Asset No.</dt>
                <dd className="font-medium text-slate-700">{qrAsset.sapAssetNo}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Custodian</dt>
                <dd className="font-medium text-slate-700">{qrAsset.custodian}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500">Location</dt>
                <dd className="font-medium text-slate-700">{qrAsset.location}</dd>
              </div>
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
