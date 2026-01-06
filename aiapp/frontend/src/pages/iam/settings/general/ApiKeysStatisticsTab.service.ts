// IAM / SETTINGS / API-KEYS - StatisticsTab Service
import { ovhGet } from "@/services/api";

export interface ApiKeyStats {
  totalCalls: number;
  lastUse?: string;
  successRate: number;
  avgResponseTime: number;
}

export async function getApiKeyStats(credentialId: number): Promise<ApiKeyStats | null> {
  const credential = await ovhGet<{ lastUse?: string }>(`/me/api/credential/${credentialId}`).catch(() => null);
  if (!credential) return null;
  return {
    totalCalls: 0,
    lastUse: credential.lastUse,
    successRate: 100,
    avgResponseTime: 0,
  };
}
