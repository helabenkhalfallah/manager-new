// IAM / SETTINGS / SSO - LogsTab Service
import { ovhGet } from "@/services/api";

export interface SsoLog {
  timestamp: string;
  action: string;
  user?: string;
  status: "success" | "failed";
  ip?: string;
  details?: string;
}

export async function getSsoLogs(providerId: string, limit = 100): Promise<SsoLog[]> {
  return ovhGet<SsoLog[]>(`/me/identity/provider/${providerId}/log`, { limit }).catch(() => []);
}
