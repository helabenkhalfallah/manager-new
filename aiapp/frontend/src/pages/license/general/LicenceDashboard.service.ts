// ============================================================
// LICENCE / GENERAL - Service Dashboard
// ============================================================

import { ovhGet } from "@/services/api";

export interface LicenceSummary {
  // KPI totals
  totalCount: number;
  activeCount: number;
  expiringCount: number;
  monthlyCost: number;
  // By type
  cpanelCount: number;
  pleskCount: number;
  windowsCount: number;
  sqlserverCount: number;
  directadminCount: number;
  cloudlinuxCount: number;
  virtuozzoCount: number;
  officeCount: number;
}

export async function getLicenceSummary(): Promise<LicenceSummary> {
  const [cpanel, plesk, windows, sqlserver, directadmin, cloudlinux, virtuozzo, office] =
    await Promise.allSettled([
      ovhGet<string[]>("/license/cpanel"),
      ovhGet<string[]>("/license/plesk"),
      ovhGet<string[]>("/license/windows"),
      ovhGet<string[]>("/license/sqlserver"),
      ovhGet<string[]>("/license/directadmin"),
      ovhGet<string[]>("/license/cloudLinux"),
      ovhGet<string[]>("/license/virtuozzo"),
      ovhGet<{ id: number }[]>("/license/office"),
    ]);

  const counts = {
    cpanelCount: cpanel.status === "fulfilled" ? cpanel.value.length : 0,
    pleskCount: plesk.status === "fulfilled" ? plesk.value.length : 0,
    windowsCount: windows.status === "fulfilled" ? windows.value.length : 0,
    sqlserverCount: sqlserver.status === "fulfilled" ? sqlserver.value.length : 0,
    directadminCount: directadmin.status === "fulfilled" ? directadmin.value.length : 0,
    cloudlinuxCount: cloudlinux.status === "fulfilled" ? cloudlinux.value.length : 0,
    virtuozzoCount: virtuozzo.status === "fulfilled" ? virtuozzo.value.length : 0,
    officeCount: office.status === "fulfilled" ? office.value.length : 0,
  };

  const totalCount = Object.values(counts).reduce((sum, c) => sum + c, 0);

  return {
    totalCount,
    activeCount: totalCount, // All licenses are considered active for now
    expiringCount: 0, // Would need detailed API calls to determine
    monthlyCost: 0, // Would need billing API to calculate
    ...counts,
  };
}
