// PUBLIC-CLOUD / AI-ML / INFERENCE - Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface InferenceEndpoint {
  id: string;
  name: string;
  model: string;
  status: "RUNNING" | "STOPPED" | "SCALING" | "ERROR";
  region: string;
  flavor: string;
  replicas: number;
  url?: string;
  createdAt: string;
}

export async function getInferenceEndpoints(projectId: string): Promise<InferenceEndpoint[]> {
  return ovhGet<InferenceEndpoint[]>(`/cloud/project/${projectId}/ai/app`).catch(() => []);
}

export async function createInferenceEndpoint(projectId: string, data: { name: string; model: string; region: string; flavor: string; replicas: number }): Promise<InferenceEndpoint> {
  return ovhPost<InferenceEndpoint>(`/cloud/project/${projectId}/ai/app`, data);
}

export async function scaleEndpoint(projectId: string, endpointId: string, replicas: number): Promise<void> {
  return ovhPost(`/cloud/project/${projectId}/ai/app/${endpointId}/scale`, { replicas });
}

export async function deleteInferenceEndpoint(projectId: string, endpointId: string): Promise<void> {
  return ovhDelete(`/cloud/project/${projectId}/ai/app/${endpointId}`);
}
