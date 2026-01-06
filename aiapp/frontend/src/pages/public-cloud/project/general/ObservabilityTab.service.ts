// PUBLIC-CLOUD / PROJET / OBSERVABILITE - Service
import { ovhGet, ovhPost } from "@/services/api";

export interface MetricsConfig {
  enabled: boolean;
  retentionDays: number;
  endpoint?: string;
}

export interface LogsConfig {
  enabled: boolean;
  retentionDays: number;
  streamId?: string;
}

export interface AlertRule {
  id: string;
  name: string;
  metric: string;
  condition: string;
  threshold: number;
  enabled: boolean;
}

export async function getMetricsConfig(projectId: string): Promise<MetricsConfig> {
  return ovhGet<MetricsConfig>(`/cloud/project/${projectId}/observability/metrics`).catch(() => ({
    enabled: false,
    retentionDays: 30,
  }));
}

export async function getLogsConfig(projectId: string): Promise<LogsConfig> {
  return ovhGet<LogsConfig>(`/cloud/project/${projectId}/observability/logs`).catch(() => ({
    enabled: false,
    retentionDays: 7,
  }));
}

export async function getAlertRules(projectId: string): Promise<AlertRule[]> {
  return ovhGet<AlertRule[]>(`/cloud/project/${projectId}/observability/alerting/rule`).catch(() => []);
}

export async function enableMetrics(projectId: string): Promise<MetricsConfig> {
  return ovhPost<MetricsConfig>(`/cloud/project/${projectId}/observability/metrics/enable`, {});
}
