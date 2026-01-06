// IAM / OBSERVABILITY / AUDIT - AuditTab Service
import { ovhGet } from "@/services/api";

export interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  actor: string;
  resource: string;
  status: "success" | "failure";
  details?: string;
}

interface AuditFilter {
  action?: string;
  status?: string;
}

export async function getAuditLogs(filter?: AuditFilter): Promise<AuditLog[]> {
  const params = new URLSearchParams();
  if (filter?.action) params.append("action", filter.action);
  if (filter?.status) params.append("status", filter.status);
  const query = params.toString() ? `?${params.toString()}` : "";
  return ovhGet<AuditLog[]>(`/iam/logs/audit${query}`).catch(() => []);
}

export async function getAuditLogById(logId: string): Promise<AuditLog | null> {
  return ovhGet<AuditLog>(`/iam/logs/audit/${logId}`).catch(() => null);
}
