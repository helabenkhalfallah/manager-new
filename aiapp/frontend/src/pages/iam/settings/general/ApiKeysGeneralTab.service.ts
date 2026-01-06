// IAM / SETTINGS / API-KEYS - GeneralTab Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface ApiKey {
  credentialId: number;
  applicationId: number;
  name?: string;
  status: "validated" | "pendingValidation" | "refused" | "expired";
  creation: string;
  expiration?: string;
  lastUse?: string;
}

export async function getApiKeys(): Promise<ApiKey[]> {
  const ids = await ovhGet<number[]>("/me/api/credential").catch(() => []);
  const keys: ApiKey[] = [];
  for (const id of ids.slice(0, 100)) {
    const key = await ovhGet<ApiKey>(`/me/api/credential/${id}`).catch(() => null);
    if (key) keys.push(key);
  }
  return keys;
}

export async function revokeApiKey(credentialId: number): Promise<boolean> {
  return ovhDelete(`/me/api/credential/${credentialId}`).then(() => true).catch(() => false);
}
