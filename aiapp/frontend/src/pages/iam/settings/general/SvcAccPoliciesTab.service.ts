// IAM / SETTINGS / SERVICE-ACCOUNTS - PoliciesTab Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface SAPolicy {
  id: string;
  name: string;
  description?: string;
}

export async function getServiceAccountPolicies(accountId: string): Promise<SAPolicy[]> {
  return ovhGet<SAPolicy[]>(`/iam/serviceAccount/${accountId}/policy`).catch(() => []);
}

export async function attachPolicy(accountId: string, policyId: string): Promise<boolean> {
  return ovhPost(`/iam/serviceAccount/${accountId}/policy/${policyId}`, {}).then(() => true).catch(() => false);
}

export async function detachPolicy(accountId: string, policyId: string): Promise<boolean> {
  return ovhDelete(`/iam/serviceAccount/${accountId}/policy/${policyId}`).then(() => true).catch(() => false);
}
