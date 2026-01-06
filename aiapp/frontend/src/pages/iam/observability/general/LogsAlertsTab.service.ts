// IAM / OBSERVABILITY / LOGS - AlertsTab Service
import { ovhGet, ovhPost, ovhPut, ovhDelete } from "@/services/api";

export interface LogAlert {
  alertId: string;
  title: string;
  condition: string;
  threshold: number;
  enabled: boolean;
}

export async function getLogsAlerts(serviceName: string): Promise<LogAlert[]> {
  const ids = await ovhGet<string[]>(`/dbaas/logs/${serviceName}/output/graylog/alert`).catch(() => []);
  const alerts: LogAlert[] = [];
  for (const id of ids.slice(0, 20)) {
    const alert = await ovhGet<LogAlert>(`/dbaas/logs/${serviceName}/output/graylog/alert/${id}`).catch(() => null);
    if (alert) alerts.push(alert);
  }
  return alerts;
}

export async function createAlert(serviceName: string, data: Partial<LogAlert>): Promise<LogAlert | null> {
  return ovhPost<LogAlert>(`/dbaas/logs/${serviceName}/output/graylog/alert`, data).catch(() => null);
}

export async function toggleAlert(serviceName: string, alertId: string, enabled: boolean): Promise<boolean> {
  return ovhPut(`/dbaas/logs/${serviceName}/output/graylog/alert/${alertId}`, { enabled }).then(() => true).catch(() => false);
}

export async function deleteAlert(serviceName: string, alertId: string): Promise<boolean> {
  return ovhDelete(`/dbaas/logs/${serviceName}/output/graylog/alert/${alertId}`).then(() => true).catch(() => false);
}
