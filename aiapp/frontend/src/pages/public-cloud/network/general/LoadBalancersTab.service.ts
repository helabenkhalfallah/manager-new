// ============================================================
// PUBLIC-CLOUD / NETWORK / LOAD-BALANCERS - Service ISOLÉ
// ============================================================

import { ovhGet, ovhPost, ovhDelete } from "../../../../services/api";
import type { LoadBalancer, Listener, Pool } from "../../network.types";

// ======================== Load Balancers ========================

export async function getLoadBalancers(projectId: string): Promise<LoadBalancer[]> {
  return ovhGet<LoadBalancer[]>(`/cloud/project/${projectId}/loadbalancer`);
}

export async function getLoadBalancer(projectId: string, lbId: string): Promise<LoadBalancer> {
  return ovhGet<LoadBalancer>(`/cloud/project/${projectId}/loadbalancer/${lbId}`);
}

export async function createLoadBalancer(projectId: string, data: Partial<LoadBalancer>): Promise<LoadBalancer> {
  return ovhPost<LoadBalancer>(`/cloud/project/${projectId}/loadbalancer`, data);
}

export async function deleteLoadBalancer(projectId: string, lbId: string): Promise<void> {
  return ovhDelete(`/cloud/project/${projectId}/loadbalancer/${lbId}`);
}

// ======================== Listeners ========================

export async function getListeners(projectId: string, lbId: string): Promise<Listener[]> {
  return ovhGet<Listener[]>(`/cloud/project/${projectId}/loadbalancer/${lbId}/listener`);
}

// ======================== Pools ========================

export async function getPools(projectId: string, lbId: string): Promise<Pool[]> {
  return ovhGet<Pool[]>(`/cloud/project/${projectId}/loadbalancer/${lbId}/pool`);
}
