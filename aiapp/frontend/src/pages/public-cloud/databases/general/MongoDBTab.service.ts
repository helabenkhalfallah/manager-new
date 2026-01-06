// PUBLIC-CLOUD / DATABASES / MONGODB - Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface MongoDBInstance {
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

export async function getMongoDBInstances(projectId: string): Promise<MongoDBInstance[]> {
  return ovhGet<MongoDBInstance[]>(`/cloud/project/${projectId}/database/mongodb`).catch(() => []);
}

export async function createMongoDBInstance(projectId: string, data: { description: string; version: string; plan: string; region: string }): Promise<MongoDBInstance> {
  return ovhPost<MongoDBInstance>(`/cloud/project/${projectId}/database/mongodb`, data);
}

export async function deleteMongoDBInstance(projectId: string, instanceId: string): Promise<void> {
  return ovhDelete(`/cloud/project/${projectId}/database/mongodb/${instanceId}`);
}
