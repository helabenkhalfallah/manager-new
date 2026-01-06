// PUBLIC-CLOUD / DATABASES / REDIS - Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface RedisInstance {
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

export async function getRedisInstances(projectId: string): Promise<RedisInstance[]> {
  return ovhGet<RedisInstance[]>(`/cloud/project/${projectId}/database/redis`).catch(() => []);
}

export async function createRedisInstance(projectId: string, data: { description: string; version: string; plan: string; region: string }): Promise<RedisInstance> {
  return ovhPost<RedisInstance>(`/cloud/project/${projectId}/database/redis`, data);
}

export async function deleteRedisInstance(projectId: string, instanceId: string): Promise<void> {
  return ovhDelete(`/cloud/project/${projectId}/database/redis/${instanceId}`);
}
