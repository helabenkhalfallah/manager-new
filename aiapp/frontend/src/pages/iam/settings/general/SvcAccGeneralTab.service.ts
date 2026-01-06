// IAM / SETTINGS / SERVICE-ACCOUNTS - GeneralTab Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface SettingsServiceAccount {
  id: string;
  name: string;
  description?: string;
  status: "active" | "disabled";
  createdAt: string;
}

export async function getServiceAccounts(): Promise<SettingsServiceAccount[]> {
  const ids = await ovhGet<string[]>("/iam/serviceAccount").catch(() => []);
  const accounts: SettingsServiceAccount[] = [];
  for (const id of ids.slice(0, 100)) {
    const account = await ovhGet<SettingsServiceAccount>(`/iam/serviceAccount/${id}`).catch(() => null);
    if (account) accounts.push(account);
  }
  return accounts;
}

export async function createServiceAccount(data: { name: string; description?: string }): Promise<SettingsServiceAccount | null> {
  return ovhPost<SettingsServiceAccount>("/iam/serviceAccount", data).catch(() => null);
}

export async function deleteServiceAccount(id: string): Promise<boolean> {
  return ovhDelete(`/iam/serviceAccount/${id}`).then(() => true).catch(() => false);
}
