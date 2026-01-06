// PUBLIC-CLOUD / QUANTUM / GENERAL - Service
import { ovhGet } from "@/services/api";

export interface QuantumNotebook {
  id: string;
  name: string;
  provider: "quandela" | "ibm" | "pasqal";
  status: "running" | "stopped" | "error";
  region: string;
  createdAt: string;
}

export interface QuantumSummary {
  notebooks: { running: number; stopped: number };
  jobsCompleted: number;
  creditsUsed: number;
  creditsRemaining: number;
}

export async function getQuantumNotebooks(projectId: string): Promise<QuantumNotebook[]> {
  return ovhGet<QuantumNotebook[]>(`/cloud/project/${projectId}/quantum/notebook`).catch(() => []);
}

export async function getQuantumSummary(projectId: string): Promise<QuantumSummary> {
  return ovhGet<QuantumSummary>(`/cloud/project/${projectId}/quantum/summary`).catch(() => ({
    notebooks: { running: 0, stopped: 0 },
    jobsCompleted: 0,
    creditsUsed: 0,
    creditsRemaining: 0,
  }));
}
