// ============================================================
// PRIVATE-CLOUD / STORAGE / GENERAL - Service
// ============================================================

import { ovhGet } from "@/services/api";

export interface NasHaDetails {
  serviceName: string;
  ip: string;
  datacenter: string;
  zpoolSize: number;
  zpoolCapacity: number;
  protocol: string;
  partitionCount: number;
}

export async function getNasHaDetails(serviceId: string): Promise<NasHaDetails> {
  const [service, partitions] = await Promise.all([
    ovhGet<{
      serviceName: string;
      ip: string;
      datacenter: string;
      zpoolSize: number;
      zpoolCapacity: number;
      protocol: string;
    }>(`/dedicated/nasha/${serviceId}`),
    ovhGet<string[]>(`/dedicated/nasha/${serviceId}/partition`),
  ]);

  return {
    ...service,
    partitionCount: partitions.length,
  };
}
