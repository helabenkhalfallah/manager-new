// ============================================================
// PRIVATE-CLOUD / GENERAL - Service Dashboard
// ============================================================

import { ovhGet } from "../../../services/api";
import type { ServiceCount } from "../general.types";

export async function getPrivateCloudSummary(): Promise<ServiceCount[]> {
  // Agrège les counts de tous les services Private Cloud
  const [vmware, nutanix, storage, veeam, sap] = await Promise.allSettled([
    ovhGet<string[]>("/dedicatedCloud"),
    ovhGet<string[]>("/nutanix"),
    ovhGet<string[]>("/dedicated/nasha"),
    ovhGet<string[]>("/license/veeam"),
    ovhGet<string[]>("/sapHana"),
  ]);

  return [
    { type: "vmware", count: vmware.status === "fulfilled" ? vmware.value.length : 0, icon: "🖥️" },
    { type: "nutanix", count: nutanix.status === "fulfilled" ? nutanix.value.length : 0, icon: "🔷" },
    { type: "managed-baremetal", count: 0, icon: "🏢" }, // Subset of VMware
    { type: "storage", count: storage.status === "fulfilled" ? storage.value.length : 0, icon: "💾" },
    { type: "veeam", count: veeam.status === "fulfilled" ? veeam.value.length : 0, icon: "🔐" },
    { type: "sap", count: sap.status === "fulfilled" ? sap.value.length : 0, icon: "📊" },
  ];
}
