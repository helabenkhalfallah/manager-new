// IAM / KEYS / KMS - VersionsTab Service
import { ovhGet, ovhPost, ovhPut } from "@/services/api";

export interface KeyVersion {
  id: string;
  keyId: string;
  state: "active" | "deactivated" | "compromised" | "destroyed";
  createdAt: string;
}

export async function getKeyVersions(keyId: string): Promise<KeyVersion[]> {
  // Parse serviceId from keyId if needed
  const parts = keyId.split("/");
  const serviceId = parts[0];
  const keyIdPart = parts[1] || keyId;

  return ovhGet<KeyVersion[]>(`/okms/resource/${serviceId}/serviceKey/${keyIdPart}/version`).catch(() => []);
}

export async function rotateKey(serviceId: string, keyId: string): Promise<KeyVersion | null> {
  return ovhPost<KeyVersion>(`/okms/resource/${serviceId}/serviceKey/${keyId}/rotate`, {}).catch(() => null);
}

export async function activateVersion(serviceId: string, keyId: string, versionId: string): Promise<boolean> {
  return ovhPut(`/okms/resource/${serviceId}/serviceKey/${keyId}/version/${versionId}`, { state: "active" }).then(() => true).catch(() => false);
}

export async function deactivateVersion(serviceId: string, keyId: string, versionId: string): Promise<boolean> {
  return ovhPut(`/okms/resource/${serviceId}/serviceKey/${keyId}/version/${versionId}`, { state: "deactivated" }).then(() => true).catch(() => false);
}
