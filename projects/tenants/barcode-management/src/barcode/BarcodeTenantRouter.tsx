'use client';

import React from 'react';
import { StoreProvider } from './lib/store';
import { AuthProvider } from './lib/auth';
import { SidebarUIProvider } from './lib/uiState';
import HomeView from './views/HomeView';
import AssetsView from './views/AssetsView';
import AssetDetailView from './views/AssetDetailView';
import MaintenanceView from './views/MaintenanceView';
import ScanView from './views/ScanView';

export interface BarcodeTenantRouterProps {
  routePath: string;
}

export default function BarcodeTenantRouter({ routePath }: BarcodeTenantRouterProps) {
  const normalized = (routePath || '/').replace(/\/+$/, '') || '/';

  const renderView = () => {
    if (normalized === '/assets') return <AssetsView />;
    if (normalized.startsWith('/assets/')) return <AssetDetailView />;
    if (normalized === '/maintenance') return <MaintenanceView />;
    if (normalized === '/scan') return <ScanView />;
    return <HomeView />;
  };

  return (
    <StoreProvider>
      <AuthProvider>
        <SidebarUIProvider>
          <div className="barcode-tenant-root space-y-4">
            {renderView()}
          </div>
        </SidebarUIProvider>
      </AuthProvider>
    </StoreProvider>
  );
}
