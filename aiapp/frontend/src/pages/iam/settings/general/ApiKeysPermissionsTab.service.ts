// IAM / SETTINGS / API-KEYS - PermissionsTab Service
import { ovhGet } from "@/services/api";

export interface ApiKeyPermission {
  method: "GET" | "POST" | "PUT" | "DELETE";
  path: string;
}

export async function getApiKeyPermissions(credentialId: number): Promise<ApiKeyPermission[]> {
  const credential = await ovhGet<{ allowedIPs?: string[]; rules?: ApiKeyPermission[] }>(`/me/api/credential/${credentialId}`).catch(() => null);
  return credential?.rules || [];
}
