// PUBLIC-CLOUD / DASHBOARD - Service
import { ovhGet } from "@/services/api";

export async function listProjects(): Promise<string[]> {
  return ovhGet<string[]>("/cloud/project").catch(() => []);
}

export async function listInstances(projectId: string): Promise<{ id: string }[]> {
  return ovhGet<{ id: string }[]>(`/cloud/project/${projectId}/instance`).catch(() => []);
}

export async function listVolumes(projectId: string): Promise<{ id: string }[]> {
  return ovhGet<{ id: string }[]>(`/cloud/project/${projectId}/volume`).catch(() => []);
}

export async function listContainers(projectId: string): Promise<{ id: string }[]> {
  return ovhGet<{ id: string }[]>(`/cloud/project/${projectId}/storage`).catch(() => []);
}
