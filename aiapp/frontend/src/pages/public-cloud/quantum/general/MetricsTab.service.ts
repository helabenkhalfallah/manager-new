// PUBLIC-CLOUD / QUANTUM / METRICS - Service
import { ovhGet } from "@/services/api";

export interface QuantumMetrics {
  period: { from: string; to: string };
  creditsUsed: number;
  jobsExecuted: number;
  averageJobDuration: number;
  byProvider: { provider: string; credits: number; jobs: number }[];
}

export async function getQuantumMetrics(projectId: string, period?: string): Promise<QuantumMetrics> {
  const query = period ? `?period=${period}` : "";
  return ovhGet<QuantumMetrics>(`/cloud/project/${projectId}/quantum/metrics${query}`).catch(() => ({
    period: { from: "", to: "" },
    creditsUsed: 0,
    jobsExecuted: 0,
    averageJobDuration: 0,
    byProvider: [],
  }));
}
