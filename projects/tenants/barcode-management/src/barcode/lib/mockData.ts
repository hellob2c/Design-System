import { Asset, AssetCategory, Department, HealthStatus, Plant } from "./types";

export const PLANTS: Plant[] = [
  { code: "RG", name: "Raigarh DCPP Plant" },
  { code: "AN", name: "Angul Plant" },
  { code: "PB", name: "Patratu Plant" },
];

export const DEPARTMENTS: Department[] = [
  { code: "MAINT", name: "Maintenance", plantCode: "RG" },
  { code: "ELEC", name: "Electrical", plantCode: "RG" },
  { code: "CIVIL", name: "Civil", plantCode: "RG" },
  { code: "IT", name: "IT & Admin", plantCode: "RG" },
  { code: "STORE", name: "Stores & Warehouse", plantCode: "RG" },
  { code: "MAINT", name: "Maintenance", plantCode: "AN" },
  { code: "PROD", name: "Production", plantCode: "AN" },
  { code: "IT", name: "IT & Admin", plantCode: "AN" },
  { code: "MAINT", name: "Maintenance", plantCode: "PB" },
  { code: "SAFETY", name: "Safety", plantCode: "PB" },
];

export const CATEGORIES: AssetCategory[] = [
  { code: "MACH", name: "Machinery", taggable: true },
  { code: "ELEQ", name: "Electrical Equipment", taggable: true },
  { code: "ITEQ", name: "IT Equipment", taggable: true },
  { code: "FURN", name: "Furniture", taggable: true },
  { code: "VEH", name: "Vehicle", taggable: true },
  { code: "HVAC", name: "HVAC / AC", taggable: true },
  { code: "BLDG", name: "Building & Civil", taggable: false },
  { code: "LAND", name: "Land", taggable: false },
];

function pad(n: number, len: number) {
  return n.toString().padStart(len, "0");
}

function seededHealth(seed: number): HealthStatus {
  const options: HealthStatus[] = ["Good", "Good", "Fair", "Needs Attention", "Critical"];
  return options[seed % options.length];
}

function generateCompanyCode(): string {
  return Math.floor(1000 + Math.random() * 9000).toString();
}

function daysFromToday(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().slice(0, 10);
}

const ASSET_NAMES: { name: string; category: string; make?: string; model?: string }[] = [
  { name: "CNC Machine", category: "MACH", make: "HMT", model: "CNC-200" },
  { name: "Welding Machine", category: "MACH", make: "Lincoln", model: "WM-450" },
  { name: "Overhead Crane 20 Ton", category: "MACH" },
  { name: "Radial Drill Machine", category: "MACH" },
  { name: "Boiler Feed Pump", category: "MACH" },
  { name: "DG Set 500 KVA", category: "ELEQ", make: "Cummins", model: "500KVA" },
  { name: "UPS 30 KVA", category: "ELEQ", make: "Emerson", model: "30KVA" },
  { name: "Transformer 250 KVA", category: "ELEQ" },
  { name: "Laptop", category: "ITEQ", make: "Dell", model: "Latitude 3420" },
  { name: "Desktop", category: "ITEQ", make: "HP", model: "ProDesk" },
  { name: "CCTV Camera", category: "ITEQ", make: "Hikvision" },
  { name: "Server Rack", category: "ITEQ" },
  { name: "Revolving Chair", category: "FURN" },
  { name: "Workstation Desk", category: "FURN" },
  { name: "Cabinet", category: "FURN" },
  { name: "Forklift", category: "VEH", make: "Toyota" },
  { name: "Pickup Truck", category: "VEH" },
  { name: "Split AC 1.5 TR", category: "HVAC", make: "LG" },
  { name: "Ductable AC", category: "HVAC", make: "Daikin" },
];

const CUSTODIANS = [
  "R. Sharma",
  "A. Verma",
  "S. Nair",
  "P. Singh",
  "M. Gupta",
  "K. Rao",
  "D. Goyal",
  "N. Patel",
];

function generateAssets(count: number): Asset[] {
  const assets: Asset[] = [];
  for (let i = 1; i <= count; i++) {
    const plant = PLANTS[i % PLANTS.length];
    const depts = DEPARTMENTS.filter((d) => d.plantCode === plant.code);
    const dept = depts[i % depts.length];
    const template = ASSET_NAMES[i % ASSET_NAMES.length];
    const category = CATEGORIES.find((c) => c.code === template.category)!;
    const sapAssetNo = `SAP${pad(100000 + i, 6)}`;
    const barcode = `${plant.code}${dept.code}${category.code}${pad(i, 6)}`;
    const health = seededHealth(i * 7 + 3);
    const lastMaint = daysFromToday(-((i * 5) % 180) - 10);
    const nextMaint = daysFromToday(30 - ((i * 5) % 180));
    const grossValue = 50000 + (i * 12345) % 5000000;
    const wdv = Math.round(grossValue * (0.3 + ((i * 13) % 60) / 100));
    const companyCode = generateCompanyCode();

    assets.push({
      id: `A${pad(i, 6)}`,
      companyCode,
      barcode,
      sapAssetNo,
      name: template.name,
      description: `${template.name}${template.model ? " " + template.model : ""}`,
      make: template.make,
      model: template.model,
      serialNo: template.make ? `SN-${pad(i, 5)}` : undefined,
      plantCode: plant.code,
      departmentCode: dept.code,
      categoryCode: category.code,
      custodian: CUSTODIANS[i % CUSTODIANS.length],
      location: `${plant.name} - Bay ${1 + (i % 6)}`,
      status: category.taggable ? "Verified_Matched_Tagged" : "Verified_Matched_NonTaggable",
      health,
      grossValue,
      wdv,
      quantity: 1,
      lastMaintenanceDate: category.taggable ? lastMaint : null,
      nextMaintenanceDate: category.taggable ? nextMaint : null,
      maintenanceHistory: category.taggable
        ? [
            {
              id: `M${pad(i, 6)}-1`,
              date: daysFromToday(-((i * 5) % 180) - 190),
              performedBy: CUSTODIANS[(i + 2) % CUSTODIANS.length],
              notes: "Routine preventive maintenance completed.",
              nextDueDate: lastMaint,
            },
            {
              id: `M${pad(i, 6)}-2`,
              date: lastMaint,
              performedBy: CUSTODIANS[(i + 1) % CUSTODIANS.length],
              notes:
                health === "Critical"
                  ? "Found significant wear, part replacement recommended."
                  : health === "Needs Attention"
                  ? "Minor issues observed, monitor closely."
                  : "No issues found. Asset in good working condition.",
              nextDueDate: nextMaint,
            },
          ]
        : [],
      taggedOn: category.taggable ? daysFromToday(-((i * 3) % 300) - 30) : null,
      stickerPrinted: category.taggable ? i % 4 !== 0 : false,
      companyName: "Jindal Steel Limited",
      discardDate: "0000-00-00",
      sbu: "6600",
      subAssetId: "0000",
    });
  }
  return assets;
}

export const INITIAL_ASSETS: Asset[] = generateAssets(120);
