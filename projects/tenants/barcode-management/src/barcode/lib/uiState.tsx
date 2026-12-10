"use client";

import React, { createContext, useContext, useState } from "react";

interface SidebarUIContextValue {
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  toggleMobile: () => void;
}

const SidebarUIContext = createContext<SidebarUIContextValue | null>(null);

export function SidebarUIProvider({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <SidebarUIContext.Provider
      value={{ mobileOpen, setMobileOpen, toggleMobile: () => setMobileOpen((o) => !o) }}
    >
      {children}
    </SidebarUIContext.Provider>
  );
}

export function useSidebarUI() {
  const ctx = useContext(SidebarUIContext);
  if (!ctx) throw new Error("useSidebarUI must be used within SidebarUIProvider");
  return ctx;
}
