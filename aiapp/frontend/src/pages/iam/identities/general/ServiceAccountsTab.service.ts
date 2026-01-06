// IAM / IDENTITIES / GENERAL - ServiceAccountsTab Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface ServiceAccount {
  id: string;
  name: string;
  description?: string;
  policyCount: number;
  creationDate: string;
  lastUsed?: string;
}

export async function getServiceAccounts(): Promise<ServiceAccount[]> {
  const ids = await ovhGet<string[]>("/iam/serviceAccount").catch(() => []);
  const accounts: ServiceAccount[] = [];
  for (const id of ids.slice(0, 100)) {
    const account = await ovhGet<ServiceAccount>(`/iam/serviceAccount/${id}`).catch(() => null);
    if (account) accounts.push(account);
  }
  return accounts;
}

export async function createServiceAccount(data: { name: string; description?: string }): Promise<ServiceAccount | null> {
  return ovhPost<ServiceAccount>("/iam/serviceAccount", data).catch(() => null);
}

export async function deleteServiceAccount(id: string): Promise<boolean> {
  return ovhDelete(`/iam/serviceAccount/${id}`).then(() => true).catch(() => false);
}
