// IAM / OBSERVABILITY / METRICS - ExploreTab Service
import { ovhGet } from "@/services/api";

export interface MetricDataPoint {
  timestamp: string;
  metric: string;
  value: number;
  labels?: Record<string, string>;
}

export async function queryMetrics(serviceName: string, query: string, timeRange: string): Promise<MetricDataPoint[]> {
  return ovhGet<MetricDataPoint[]>(`/metrics/${serviceName}/query?q=${encodeURIComponent(query)}&range=${timeRange}`).catch(() => []);
}

export async function getMetricNames(serviceName: string): Promise<string[]> {
  return ovhGet<string[]>(`/metrics/${serviceName}/label/__name__/values`).catch(() => []);
}
