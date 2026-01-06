// PUBLIC-CLOUD / DATABASES / KAFKA - Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface KafkaInstance {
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

export async function getKafkaInstances(projectId: string): Promise<KafkaInstance[]> {
  return ovhGet<KafkaInstance[]>(`/cloud/project/${projectId}/database/kafka`).catch(() => []);
}

export async function createKafkaInstance(projectId: string, data: { description: string; version: string; plan: string; region: string }): Promise<KafkaInstance> {
  return ovhPost<KafkaInstance>(`/cloud/project/${projectId}/database/kafka`, data);
}

export async function deleteKafkaInstance(projectId: string, instanceId: string): Promise<void> {
  return ovhDelete(`/cloud/project/${projectId}/database/kafka/${instanceId}`);
}
