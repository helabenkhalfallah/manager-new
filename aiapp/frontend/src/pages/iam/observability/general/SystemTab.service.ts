// IAM / OBSERVABILITY / AUDIT - SystemTab Service
import { ovhGet } from "@/services/api";

export interface SystemLog {
  id: string;
  timestamp: string;
  level: "info" | "warning" | "error";
  service: string;
  message: string;
}

export async function getSystemLogs(level?: string): Promise<SystemLog[]> {
  const query = level ? `?level=${level}` : "";
  return ovhGet<SystemLog[]>(`/iam/logs/system${query}`).catch(() => []);
}

export async function getSystemLogsByService(service: string): Promise<SystemLog[]> {
  return ovhGet<SystemLog[]>(`/iam/logs/system?service=${service}`).catch(() => []);
}
