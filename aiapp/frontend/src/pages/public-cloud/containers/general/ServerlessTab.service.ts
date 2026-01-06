// PUBLIC-CLOUD / CONTAINERS / SERVERLESS - Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface ServerlessFunction {
  id: string;
  name: string;
  description: string;
  runtime: string;
  memory: number;
  timeout: number;
  region: string;
  url: string;
  status: "running" | "stopped" | "error";
  createdAt: string;
}

export async function getServerlessFunctions(projectId: string): Promise<ServerlessFunction[]> {
  return ovhGet<ServerlessFunction[]>(`/cloud/project/${projectId}/function`).catch(() => []);
}

export async function createFunction(projectId: string, data: { name: string; runtime: string; memory: number; region: string }): Promise<ServerlessFunction> {
  return ovhPost<ServerlessFunction>(`/cloud/project/${projectId}/function`, data);
}

export async function deleteFunction(projectId: string, functionId: string): Promise<void> {
  return ovhDelete(`/cloud/project/${projectId}/function/${functionId}`);
}
