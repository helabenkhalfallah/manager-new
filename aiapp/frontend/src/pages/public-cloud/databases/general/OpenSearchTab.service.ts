// PUBLIC-CLOUD / DATABASES / OPENSEARCH - Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface OpenSearchInstance {
  id: string;
  description: string;
  status: "CREATING" | "READY" | "DELETING" | "ERROR";
  version: string;
  plan: string;
  region: string;
  nodes: number;
  storage: { size: number; type: string };
  endpoints: { component: string; uri: string }[];
  createdAt: string;
}

export async function getOpenSearchInstances(projectId: string): Promise<OpenSearchInstance[]> {
  return ovhGet<OpenSearchInstance[]>(`/cloud/project/${projectId}/database/opensearch`).catch(() => []);
}

export async function createOpenSearchInstance(projectId: string, data: { description: string; version: string; plan: string; region: string }): Promise<OpenSearchInstance> {
  return ovhPost<OpenSearchInstance>(`/cloud/project/${projectId}/database/opensearch`, data);
}

export async function deleteOpenSearchInstance(projectId: string, instanceId: string): Promise<void> {
  return ovhDelete(`/cloud/project/${projectId}/database/opensearch/${instanceId}`);
}
