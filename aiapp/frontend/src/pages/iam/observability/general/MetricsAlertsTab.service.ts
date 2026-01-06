// IAM / OBSERVABILITY / METRICS - AlertsTab Service
import { ovhGet, ovhPost, ovhPut, ovhDelete } from "@/services/api";

export interface MetricsAlert {
  alertId: string;
  name: string;
  query: string;
  threshold: number;
  enabled: boolean;
}

export async function getMetricsAlerts(serviceName: string): Promise<MetricsAlert[]> {
  return ovhGet<MetricsAlert[]>(`/metrics/${serviceName}/alert`).catch(() => []);
}

export async function createAlert(serviceName: string, data: Partial<MetricsAlert>): Promise<MetricsAlert | null> {
  return ovhPost<MetricsAlert>(`/metrics/${serviceName}/alert`, data).catch(() => null);
}

export async function toggleAlert(serviceName: string, alertId: string, enabled: boolean): Promise<boolean> {
  return ovhPut(`/metrics/${serviceName}/alert/${alertId}`, { enabled }).then(() => true).catch(() => false);
}

export async function deleteAlert(serviceName: string, alertId: string): Promise<boolean> {
  return ovhDelete(`/metrics/${serviceName}/alert/${alertId}`).then(() => true).catch(() => false);
}
