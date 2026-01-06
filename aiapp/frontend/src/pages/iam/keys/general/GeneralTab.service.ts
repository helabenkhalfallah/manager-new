// IAM / KEYS / KMS - GeneralTab Service
import { ovhGet, ovhPost } from "@/services/api";

export interface OkmsService {
  id: string;
  iam: { displayName: string; id: string; urn: string };
  kmipEndpoint: string;
  region: string;
  restEndpoint: string;
}

export interface ServiceKey {
  id: string;
  name: string;
  state: "active" | "deactivated" | "compromised" | "destroyed";
  type: "oct" | "RSA" | "EC";
  size: number;
  operations: string[];
  createdAt: string;
}

export async function getOkmsServices(): Promise<OkmsService[]> {
  const ids = await ovhGet<string[]>("/okms/resource").catch(() => []);
  const services: OkmsService[] = [];
  for (const id of ids.slice(0, 10)) {
    const svc = await ovhGet<OkmsService>(`/okms/resource/${id}`).catch(() => null);
    if (svc) services.push(svc);
  }
  return services;
}

export async function getServiceKeys(serviceId: string): Promise<ServiceKey[]> {
  const ids = await ovhGet<string[]>(`/okms/resource/${serviceId}/serviceKey`).catch(() => []);
  const keys: ServiceKey[] = [];
  for (const id of ids.slice(0, 50)) {
    const key = await ovhGet<ServiceKey>(`/okms/resource/${serviceId}/serviceKey/${id}`).catch(() => null);
    if (key) keys.push(key);
  }
  return keys;
}

export async function createKey(serviceId: string, name: string, type: string, size: number): Promise<ServiceKey | null> {
  return ovhPost<ServiceKey>(`/okms/resource/${serviceId}/serviceKey`, { name, type, size }).catch(() => null);
}
