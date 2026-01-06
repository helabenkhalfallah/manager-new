// PUBLIC-CLOUD / DATABASES / MYSQL - Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface MySQLInstance {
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

export async function getMySQLInstances(projectId: string): Promise<MySQLInstance[]> {
  return ovhGet<MySQLInstance[]>(`/cloud/project/${projectId}/database/mysql`).catch(() => []);
}

export async function createMySQLInstance(projectId: string, data: { description: string; version: string; plan: string; region: string }): Promise<MySQLInstance> {
  return ovhPost<MySQLInstance>(`/cloud/project/${projectId}/database/mysql`, data);
}

export async function deleteMySQLInstance(projectId: string, instanceId: string): Promise<void> {
  return ovhDelete(`/cloud/project/${projectId}/database/mysql/${instanceId}`);
}
