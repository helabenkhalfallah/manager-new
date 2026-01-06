// IAM / OBSERVABILITY / LOGS - ExploreTab Service
import { ovhGet } from "@/services/api";

export interface LogEntry {
  timestamp: string;
  level: "info" | "warning" | "error" | "debug";
  source: string;
  message: string;
}

export async function searchLogs(serviceName: string, query: string, timeRange: string): Promise<LogEntry[]> {
  // Simulated search - real implementation would use Graylog/OpenSearch API
  return ovhGet<LogEntry[]>(`/dbaas/logs/${serviceName}/search?q=${encodeURIComponent(query)}&range=${timeRange}`).catch(() => []);
}

export async function getRecentLogs(serviceName: string, limit: number = 100): Promise<LogEntry[]> {
  return ovhGet<LogEntry[]>(`/dbaas/logs/${serviceName}/recent?limit=${limit}`).catch(() => []);
}
