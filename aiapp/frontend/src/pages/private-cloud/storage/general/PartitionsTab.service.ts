// ============================================================
// PRIVATE-CLOUD / STORAGE / PARTITIONS - Service
// ============================================================

import { ovhGet } from "@/services/api";

export interface Partition {
  partitionName: string;
  size: number;
  protocol: string;
  partitionDescription?: string;
}

export async function getPartitions(serviceId: string): Promise<Partition[]> {
  const names = await ovhGet<string[]>(`/dedicated/nasha/${serviceId}/partition`);

  const details = await Promise.all(
    names.map((name) =>
      ovhGet<Partition>(`/dedicated/nasha/${serviceId}/partition/${name}`)
    )
  );

  return details;
}
