// IAM / OBSERVABILITY / LOGS - DashboardsTab Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface LogDashboard {
  dashboardId: string;
  title: string;
  description: string;
  createdAt: string;
}

export async function getLogsDashboards(serviceName: string): Promise<LogDashboard[]> {
  const ids = await ovhGet<string[]>(`/dbaas/logs/${serviceName}/output/graylog/dashboard`).catch(() => []);
  const dashboards: LogDashboard[] = [];
  for (const id of ids.slice(0, 20)) {
    const dash = await ovhGet<LogDashboard>(`/dbaas/logs/${serviceName}/output/graylog/dashboard/${id}`).catch(() => null);
    if (dash) dashboards.push(dash);
  }
  return dashboards;
}

export async function createDashboard(serviceName: string, title: string, description: string): Promise<LogDashboard | null> {
  return ovhPost<LogDashboard>(`/dbaas/logs/${serviceName}/output/graylog/dashboard`, { title, description }).catch(() => null);
}

export async function deleteDashboard(serviceName: string, dashboardId: string): Promise<boolean> {
  return ovhDelete(`/dbaas/logs/${serviceName}/output/graylog/dashboard/${dashboardId}`).then(() => true).catch(() => false);
}
