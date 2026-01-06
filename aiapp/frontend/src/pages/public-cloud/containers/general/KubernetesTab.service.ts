// ============================================================
// PUBLIC-CLOUD / CONTAINERS / KUBERNETES - Service ISOLÉ
// ============================================================

import { ovhGet, ovhPost, ovhDelete } from "../../../../services/api";
import type { Cluster, NodePool } from "../containers.types";

// ======================== Clusters ========================

export async function getClusters(projectId: string): Promise<Cluster[]> {
  return ovhGet<Cluster[]>(`/cloud/project/${projectId}/kube`);
}

export async function getCluster(projectId: string, clusterId: string): Promise<Cluster> {
  return ovhGet<Cluster>(`/cloud/project/${projectId}/kube/${clusterId}`);
}

export async function createCluster(projectId: string, data: Partial<Cluster>): Promise<Cluster> {
  return ovhPost<Cluster>(`/cloud/project/${projectId}/kube`, data);
}

export async function deleteCluster(projectId: string, clusterId: string): Promise<void> {
  return ovhDelete(`/cloud/project/${projectId}/kube/${clusterId}`);
}

// ======================== Node Pools ========================

export async function getNodePools(projectId: string, clusterId: string): Promise<NodePool[]> {
  return ovhGet<NodePool[]>(`/cloud/project/${projectId}/kube/${clusterId}/nodepool`);
}

// ======================== Kubeconfig ========================

export async function getKubeconfig(projectId: string, clusterId: string): Promise<string> {
  return ovhGet<string>(`/cloud/project/${projectId}/kube/${clusterId}/kubeconfig`);
}
