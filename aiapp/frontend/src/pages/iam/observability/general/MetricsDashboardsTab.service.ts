// IAM / OBSERVABILITY / METRICS - DashboardsTab Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface MetricsDashboard {
  dashboardId: string;
  title: string;
  description: string;
  panels: number;
}

export async function getMetricsDashboards(serviceName: string): Promise<MetricsDashboard[]> {
  return ovhGet<MetricsDashboard[]>(`/metrics/${serviceName}/dashboard`).catch(() => []);
}

export async function createDashboard(serviceName: string, title: string, description: string): Promise<MetricsDashboard | null> {
  return ovhPost<MetricsDashboard>(`/metrics/${serviceName}/dashboard`, { title, description }).catch(() => null);
}

export async function deleteDashboard(serviceName: string, dashboardId: string): Promise<boolean> {
  return ovhDelete(`/metrics/${serviceName}/dashboard/${dashboardId}`).then(() => true).catch(() => false);
}
