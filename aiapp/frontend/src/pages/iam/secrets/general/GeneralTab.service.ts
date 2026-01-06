// IAM / SECRETS / GENERAL - GeneralTab Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface Secret {
  id: string;
  name: string;
  description?: string;
  versionsCount: number;
  createdAt: string;
  updatedAt: string;
}

export async function getSecrets(serviceId: string): Promise<Secret[]> {
  const ids = await ovhGet<string[]>(`/secretManager/${serviceId}/secret`).catch(() => []);
  const secrets: Secret[] = [];
  for (const id of ids.slice(0, 100)) {
    const secret = await ovhGet<Secret>(`/secretManager/${serviceId}/secret/${id}`).catch(() => null);
    if (secret) secrets.push(secret);
  }
  return secrets;
}

export async function getSecret(serviceId: string, secretId: string): Promise<Secret | null> {
  return ovhGet<Secret>(`/secretManager/${serviceId}/secret/${secretId}`).catch(() => null);
}

export async function createSecret(serviceId: string, data: { name: string; description?: string }): Promise<Secret | null> {
  return ovhPost<Secret>(`/secretManager/${serviceId}/secret`, data).catch(() => null);
}

export async function deleteSecret(serviceId: string, secretId: string): Promise<boolean> {
  return ovhDelete(`/secretManager/${serviceId}/secret/${secretId}`).then(() => true).catch(() => false);
}
