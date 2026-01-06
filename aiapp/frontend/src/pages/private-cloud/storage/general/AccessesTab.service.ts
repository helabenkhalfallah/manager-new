// ============================================================
// PRIVATE-CLOUD / STORAGE / ACCESSES - Service
// ============================================================

import { ovhGet } from "@/services/api";

export interface Access {
  partitionName: string;
  ip: string;
  type: "readonly" | "readwrite";
}

export async function getAccesses(serviceId: string): Promise<Access[]> {
  const partitions = await ovhGet<string[]>(`/dedicated/nasha/${serviceId}/partition`);

  const allAccesses: Access[] = [];

  for (const partitionName of partitions) {
    const ips = await ovhGet<string[]>(
      `/dedicated/nasha/${serviceId}/partition/${partitionName}/access`
    ).catch(() => []);

    for (const ip of ips) {
      const access = await ovhGet<{ type: string }>(
        `/dedicated/nasha/${serviceId}/partition/${partitionName}/access/${encodeURIComponent(ip)}`
      ).catch(() => null);

      if (access) {
        allAccesses.push({
          partitionName,
          ip,
          type: access.type as "readonly" | "readwrite",
        });
      }
    }
  }

  return allAccesses;
}
