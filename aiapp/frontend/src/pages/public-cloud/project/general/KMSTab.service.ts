// PUBLIC-CLOUD / PROJET / KMS - Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface KmsKey {
  id: string;
  name: string;
  type: "aes256" | "rsa2048" | "rsa4096";
  state: "active" | "deactivated" | "compromised" | "destroyed";
  creationDate: string;
  deactivationDate?: string;
}

export interface KmsServiceKey {
  id: string;
  serviceKeyId: string;
  serviceName: string;
  creationDate: string;
}

export async function getKmsKeys(projectId: string): Promise<KmsKey[]> {
  return ovhGet<KmsKey[]>(`/cloud/project/${projectId}/kms/key`).catch(() => []);
}

export async function createKmsKey(projectId: string, data: { name: string; type: string }): Promise<KmsKey> {
  return ovhPost<KmsKey>(`/cloud/project/${projectId}/kms/key`, data);
}

export async function deleteKmsKey(projectId: string, keyId: string): Promise<void> {
  return ovhDelete(`/cloud/project/${projectId}/kms/key/${keyId}`);
}

export async function getKmsServiceKeys(projectId: string): Promise<KmsServiceKey[]> {
  return ovhGet<KmsServiceKey[]>(`/cloud/project/${projectId}/kms/serviceKey`).catch(() => []);
}
