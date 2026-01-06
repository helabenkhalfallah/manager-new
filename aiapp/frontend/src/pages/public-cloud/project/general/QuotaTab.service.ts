// PUBLIC-CLOUD / PROJET / QUOTA - Service
import { ovhGet, ovhPost } from "@/services/api";

export interface Quota {
  region: string;
  instance: { maxCores: number; usedCores: number; maxInstances: number; usedInstances: number; maxRam: number; usedRam: number };
  volume: { maxGigabytes: number; usedGigabytes: number; maxVolumeCount: number; usedVolumeCount: number };
  network: { maxNetworks: number; usedNetworks: number; maxFloatingIPs: number; usedFloatingIPs: number };
  loadbalancer: { maxLoadbalancers: number; usedLoadbalancers: number };
}

export async function getQuotas(projectId: string): Promise<Quota[]> {
  return ovhGet<Quota[]>(`/cloud/project/${projectId}/quota`).catch(() => []);
}

export async function requestQuotaIncrease(projectId: string, data: { region: string; description: string }): Promise<void> {
  return ovhPost(`/cloud/project/${projectId}/quota/increase`, data);
}
