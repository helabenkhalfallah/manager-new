// IAM / SETTINGS / SERVICE-ACCOUNTS - CredentialsTab Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface SACredential {
  id: string;
  name?: string;
  type: "apiKey" | "certificate";
  createdAt: string;
  expiresAt?: string;
}

export async function getServiceAccountCredentials(accountId: string): Promise<SACredential[]> {
  return ovhGet<SACredential[]>(`/iam/serviceAccount/${accountId}/credential`).catch(() => []);
}

export async function createCredential(accountId: string, data: { name?: string; type: string }): Promise<SACredential | null> {
  return ovhPost<SACredential>(`/iam/serviceAccount/${accountId}/credential`, data).catch(() => null);
}

export async function revokeCredential(accountId: string, credentialId: string): Promise<boolean> {
  return ovhDelete(`/iam/serviceAccount/${accountId}/credential/${credentialId}`).then(() => true).catch(() => false);
}
