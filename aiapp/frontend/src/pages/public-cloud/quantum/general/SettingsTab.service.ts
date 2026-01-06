// PUBLIC-CLOUD / QUANTUM / SETTINGS - Service
import { ovhGet, ovhPut } from "@/services/api";

export interface QuantumSettings {
  defaultProvider: "quandela" | "ibm" | "pasqal";
  autoShutdownEnabled: boolean;
  autoShutdownMinutes: number;
  notificationsEnabled: boolean;
  creditAlertThreshold: number;
}

export async function getQuantumSettings(projectId: string): Promise<QuantumSettings> {
  return ovhGet<QuantumSettings>(`/cloud/project/${projectId}/quantum/settings`).catch(() => ({
    defaultProvider: "quandela",
    autoShutdownEnabled: true,
    autoShutdownMinutes: 60,
    notificationsEnabled: true,
    creditAlertThreshold: 100,
  }));
}

export async function updateQuantumSettings(projectId: string, settings: Partial<QuantumSettings>): Promise<QuantumSettings> {
  return ovhPut<QuantumSettings>(`/cloud/project/${projectId}/quantum/settings`, settings);
}
