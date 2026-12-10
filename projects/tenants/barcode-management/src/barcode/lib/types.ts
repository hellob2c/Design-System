export type HealthStatus = "Good" | "Fair" | "Needs Attention" | "Critical";

export type AssetStatus =
  | "Verified_Matched_Tagged"
  | "Verified_Matched_NonTaggable"
  | "Scrapped"
  | "ZeroValue"
  | "BuyBack"
  | "UnmatchedExcess";

export interface Plant {
  code: string;
  name: string;
}

export interface Department {
  code: string;
  name: string;
  plantCode: string;
}

export interface AssetCategory {
  code: string;
  name: string;
  taggable: boolean;
}

export interface MaintenanceRecord {
  id: string;
  date: string; // ISO date of maintenance performed
  performedBy: string;
  notes: string;
  nextDueDate: string; // ISO date
}

export interface Asset {
  companyName: string;
  discardDate: string;
  sbu: string;
  subAssetId: string;
  companyCode: string;
  id: string; // internal id
  barcode: string; // generated code
  sapAssetNo: string;
  name: string;
  description: string;
  make?: string;
  model?: string;
  serialNo?: string;
  plantCode: string;
  departmentCode: string;
  categoryCode: string;
  custodian: string;
  location: string;
  status: AssetStatus;
  health: HealthStatus;
  grossValue: number;
  wdv: number;
  quantity: number;
  lastMaintenanceDate: string | null;
  nextMaintenanceDate: string | null;
  maintenanceHistory: MaintenanceRecord[];
  taggedOn: string | null;
  stickerPrinted: boolean;
  printedOn?: string | null;
}
