"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Asset, MaintenanceRecord } from "./types";
import { INITIAL_ASSETS } from "./mockData";

const STORAGE_KEY = "barcode-app-assets-v1";

interface StoreContextValue {
  assets: Asset[];
  addAsset: (asset: Asset) => void;
  updateAsset: (id: string, patch: Partial<Asset>) => void;
  markStickerPrinted: (id: string) => void;
  addMaintenanceRecord: (id: string, record: MaintenanceRecord) => void;
  findByBarcode: (barcode: string) => Asset | undefined;
  resetToSampleData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setAssets(JSON.parse(raw));
      } else {
        setAssets(INITIAL_ASSETS);
      }
    } catch {
      setAssets(INITIAL_ASSETS);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(assets));
    } catch {
      // ignore quota errors in prototype
    }
  }, [assets, loaded]);

  const value = useMemo<StoreContextValue>(
    () => ({
      assets,
      addAsset: (asset) => setAssets((prev) => [asset, ...prev]),
      updateAsset: (id, patch) =>
        setAssets((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a))),
      markStickerPrinted: (id) =>
        setAssets((prev) => prev.map((a) => (a.id === id ? { ...a, stickerPrinted: true } : a))),
      addMaintenanceRecord: (id, record) =>
        setAssets((prev) =>
          prev.map((a) =>
            a.id === id
              ? {
                  ...a,
                  maintenanceHistory: [...a.maintenanceHistory, record],
                  lastMaintenanceDate: record.date,
                  nextMaintenanceDate: record.nextDueDate,
                }
              : a
          )
        ),
      findByBarcode: (barcode) => assets.find((a) => a.barcode === barcode),
      resetToSampleData: () => setAssets(INITIAL_ASSETS),
    }),
    [assets]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
