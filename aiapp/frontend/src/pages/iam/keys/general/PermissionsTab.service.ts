// IAM / KEYS / KMS - PermissionsTab Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface KeyPermission {
  id: string;
  identityUrn: string;
  allowedOperations: string[];
  createdAt: string;
}

export async function getKeyPermissions(keyId: string): Promise<KeyPermission[]> {
  const parts = keyId.split("/");
  const serviceId = parts[0];
  const keyIdPart = parts[1] || keyId;

  return ovhGet<KeyPermission[]>(`/okms/resource/${serviceId}/serviceKey/${keyIdPart}/permission`).catch(() => []);
}

export async function addPermission(serviceId: string, keyId: string, identityUrn: string, operations: string[]): Promise<KeyPermission | null> {
  return ovhPost<KeyPermission>(`/okms/resource/${serviceId}/serviceKey/${keyId}/permission`, {
    identityUrn,
    allowedOperations: operations
  }).catch(() => null);
}

export async function deletePermission(serviceId: string, keyId: string, permissionId: string): Promise<boolean> {
  return ovhDelete(`/okms/resource/${serviceId}/serviceKey/${keyId}/permission/${permissionId}`).then(() => true).catch(() => false);
}
