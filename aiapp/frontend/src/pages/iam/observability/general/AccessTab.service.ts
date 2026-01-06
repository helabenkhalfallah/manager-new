// IAM / OBSERVABILITY / AUDIT - AccessTab Service
import { ovhGet } from "@/services/api";

export interface AccessLog {
  id: string;
  timestamp: string;
  user: string;
  ip: string;
  method: string;
  path: string;
  status: number;
}

export async function getAccessLogs(): Promise<AccessLog[]> {
  return ovhGet<AccessLog[]>("/iam/logs/access").catch(() => []);
}

export async function getAccessLogsByUser(userId: string): Promise<AccessLog[]> {
  return ovhGet<AccessLog[]>(`/iam/logs/access?user=${userId}`).catch(() => []);
}
