// PUBLIC-CLOUD / DATABASES / GENERAL - Service
import { ovhGet } from "@/services/api";

export interface DatabaseSummary {
  engine: string;
  count: number;
  totalNodes: number;
  totalStorage: number;
}

export async function getDatabasesSummary(projectId: string): Promise<DatabaseSummary[]> {
  return ovhGet<DatabaseSummary[]>(`/cloud/project/${projectId}/database/summary`).catch(() => []);
}
