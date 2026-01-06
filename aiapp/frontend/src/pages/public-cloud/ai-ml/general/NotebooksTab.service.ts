// PUBLIC-CLOUD / AI-ML / NOTEBOOKS - Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface Notebook {
  id: string;
  name: string;
  framework: string;
  status: "RUNNING" | "STOPPED" | "STARTING" | "STOPPING" | "ERROR";
  region: string;
  flavor: string;
  url?: string;
  createdAt: string;
}

export async function getNotebooks(projectId: string): Promise<Notebook[]> {
  return ovhGet<Notebook[]>(`/cloud/project/${projectId}/ai/notebook`).catch(() => []);
}

export async function createNotebook(projectId: string, data: { name: string; framework: string; region: string; flavor: string }): Promise<Notebook> {
  return ovhPost<Notebook>(`/cloud/project/${projectId}/ai/notebook`, data);
}

export async function startNotebook(projectId: string, notebookId: string): Promise<void> {
  return ovhPost(`/cloud/project/${projectId}/ai/notebook/${notebookId}/start`, {});
}

export async function stopNotebook(projectId: string, notebookId: string): Promise<void> {
  return ovhPost(`/cloud/project/${projectId}/ai/notebook/${notebookId}/stop`, {});
}

export async function deleteNotebook(projectId: string, notebookId: string): Promise<void> {
  return ovhDelete(`/cloud/project/${projectId}/ai/notebook/${notebookId}`);
}
