// PUBLIC-CLOUD / AI-ML / TRAINING - Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface TrainingJob {
  id: string;
  name: string;
  framework: string;
  status: "QUEUED" | "RUNNING" | "SUCCEEDED" | "FAILED" | "CANCELLED";
  region: string;
  flavor: string;
  startedAt?: string;
  finishedAt?: string;
  duration?: number;
  createdAt: string;
}

export async function getTrainingJobs(projectId: string): Promise<TrainingJob[]> {
  return ovhGet<TrainingJob[]>(`/cloud/project/${projectId}/ai/job`).catch(() => []);
}

export async function createTrainingJob(projectId: string, data: { name: string; framework: string; region: string; flavor: string; command: string }): Promise<TrainingJob> {
  return ovhPost<TrainingJob>(`/cloud/project/${projectId}/ai/job`, data);
}

export async function cancelTrainingJob(projectId: string, jobId: string): Promise<void> {
  return ovhPost(`/cloud/project/${projectId}/ai/job/${jobId}/cancel`, {});
}

export async function deleteTrainingJob(projectId: string, jobId: string): Promise<void> {
  return ovhDelete(`/cloud/project/${projectId}/ai/job/${jobId}`);
}
