// PUBLIC-CLOUD / QUANTUM / LOGS - Service
import { ovhGet } from "@/services/api";

export interface QuantumLog {
  timestamp: string;
  level: "info" | "warning" | "error";
  message: string;
  notebookId?: string;
  jobId?: string;
}

export async function getQuantumLogs(projectId: string, filters?: { notebookId?: string; level?: string }): Promise<QuantumLog[]> {
  const params = new URLSearchParams();
  if (filters?.notebookId) params.append("notebookId", filters.notebookId);
  if (filters?.level) params.append("level", filters.level);
  const query = params.toString() ? `?${params.toString()}` : "";
  return ovhGet<QuantumLog[]>(`/cloud/project/${projectId}/quantum/log${query}`).catch(() => []);
}
