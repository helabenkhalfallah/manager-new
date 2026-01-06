// PUBLIC-CLOUD / DATABASES / POSTGRESQL - Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface PostgreSQLInstance {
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

export async function getPostgreSQLInstances(projectId: string): Promise<PostgreSQLInstance[]> {
  return ovhGet<PostgreSQLInstance[]>(`/cloud/project/${projectId}/database/postgresql`).catch(() => []);
}

export async function createPostgreSQLInstance(projectId: string, data: { description: string; version: string; plan: string; region: string }): Promise<PostgreSQLInstance> {
  return ovhPost<PostgreSQLInstance>(`/cloud/project/${projectId}/database/postgresql`, data);
}

export async function deletePostgreSQLInstance(projectId: string, instanceId: string): Promise<void> {
  return ovhDelete(`/cloud/project/${projectId}/database/postgresql/${instanceId}`);
}
