// IAM / OBSERVABILITY / AUDIT - SecurityTab Service
import { ovhGet } from "@/services/api";

export interface SecurityEvent {
  id: string;
  timestamp: string;
  type: "login" | "logout" | "password_change" | "2fa_enabled" | "suspicious";
  user: string;
  ip: string;
  success: boolean;
}

export async function getSecurityEvents(type?: string): Promise<SecurityEvent[]> {
  const query = type ? `?type=${type}` : "";
  return ovhGet<SecurityEvent[]>(`/iam/logs/security${query}`).catch(() => []);
}

export async function getSecurityEventsByUser(userId: string): Promise<SecurityEvent[]> {
  return ovhGet<SecurityEvent[]>(`/iam/logs/security?user=${userId}`).catch(() => []);
}
