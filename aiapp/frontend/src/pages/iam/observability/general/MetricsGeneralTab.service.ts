// IAM / OBSERVABILITY / METRICS - GeneralTab Service
import { ovhGet } from "@/services/api";

export interface MetricsService {
  serviceName: string;
  displayName: string;
  state: "RUNNING" | "STOPPED" | "PENDING";
  plan: string;
  region: string;
}

export async function getMetricsServices(): Promise<MetricsService[]> {
  const serviceNames = await ovhGet<string[]>("/metrics").catch(() => []);
  const services: MetricsService[] = [];
  for (const name of serviceNames.slice(0, 10)) {
    const svc = await ovhGet<MetricsService>(`/metrics/${name}`).catch(() => null);
    if (svc) services.push(svc);
  }
  return services;
}

export async function getMetricsService(serviceName: string): Promise<MetricsService | null> {
  return ovhGet<MetricsService>(`/metrics/${serviceName}`).catch(() => null);
}
