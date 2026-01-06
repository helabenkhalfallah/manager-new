// PUBLIC-CLOUD / PROJET / RESOURCES - Service
import { ovhGet } from "@/services/api";

export interface ResourceSummary {
  type: "instance" | "volume" | "snapshot" | "network" | "loadbalancer" | "database" | "kubernetes";
  count: number;
  totalCost: number;
}

export interface ResourceUsage {
  compute: { instances: number; vcpus: number; ram: number };
  storage: { volumes: number; totalGB: number; snapshots: number };
  network: { privateNetworks: number; floatingIPs: number; loadBalancers: number };
}

export async function getResourceSummary(projectId: string): Promise<ResourceSummary[]> {
  return ovhGet<ResourceSummary[]>(`/cloud/project/${projectId}/usage/current`).catch(() => []);
}

export async function getResourceUsage(projectId: string): Promise<ResourceUsage | null> {
  return ovhGet<ResourceUsage>(`/cloud/project/${projectId}/resources`).catch(() => null);
}
