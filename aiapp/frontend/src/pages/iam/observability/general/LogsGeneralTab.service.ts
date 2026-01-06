// IAM / OBSERVABILITY / LOGS - GeneralTab Service (dbaas-log)
import { ovhGet } from "@/services/api";

export interface LogsService {
  serviceName: string;
  displayName: string;
  state: "RUNNING" | "STOPPED" | "PENDING";
  plan: string;
  createdAt: string;
}

export interface LogStream {
  streamId: string;
  title: string;
  description: string;
  retentionDays: number;
  indexingEnabled: boolean;
}

export async function getLogsServices(): Promise<LogsService[]> {
  const serviceNames = await ovhGet<string[]>("/dbaas/logs").catch(() => []);
  const services: LogsService[] = [];
  for (const name of serviceNames.slice(0, 10)) {
    const svc = await ovhGet<LogsService>(`/dbaas/logs/${name}`).catch(() => null);
    if (svc) services.push(svc);
  }
  return services;
}

export async function getLogsService(serviceName: string): Promise<LogsService | null> {
  return ovhGet<LogsService>(`/dbaas/logs/${serviceName}`).catch(() => null);
}

export async function getLogsStreams(serviceName: string): Promise<LogStream[]> {
  const streamIds = await ovhGet<string[]>(`/dbaas/logs/${serviceName}/output/graylog/stream`).catch(() => []);
  const streams: LogStream[] = [];
  for (const id of streamIds.slice(0, 20)) {
    const stream = await ovhGet<LogStream>(`/dbaas/logs/${serviceName}/output/graylog/stream/${id}`).catch(() => null);
    if (stream) streams.push(stream);
  }
  return streams;
}
