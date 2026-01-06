// PUBLIC-CLOUD / AI-ML / GENERAL - Service
import { ovhGet } from "@/services/api";

export interface AIMLSummary {
  notebooks: { running: number; stopped: number };
  training: { active: number; completed: number };
  inference: { deployed: number };
}

export async function getAIMLSummary(projectId: string): Promise<AIMLSummary> {
  return ovhGet<AIMLSummary>(`/cloud/project/${projectId}/ai/summary`).catch(() => ({
    notebooks: { running: 0, stopped: 0 },
    training: { active: 0, completed: 0 },
    inference: { deployed: 0 },
  }));
}
