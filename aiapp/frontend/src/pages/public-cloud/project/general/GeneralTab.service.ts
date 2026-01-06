// PUBLIC-CLOUD / PROJET / GENERAL - Service
import { ovhGet, ovhPut, ovhDelete } from "@/services/api";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: "creating" | "ok" | "deleting" | "suspended";
  creationDate: string;
  unleash: boolean;
}

export async function getProject(projectId: string): Promise<Project | null> {
  return ovhGet<Project>(`/cloud/project/${projectId}`).catch(() => null);
}

export async function updateProject(projectId: string, data: { description?: string }): Promise<Project> {
  return ovhPut<Project>(`/cloud/project/${projectId}`, data);
}

export async function deleteProject(projectId: string): Promise<void> {
  return ovhDelete(`/cloud/project/${projectId}`);
}
