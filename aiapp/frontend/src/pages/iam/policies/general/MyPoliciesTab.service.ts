// IAM / POLICIES / GENERAL - MyPoliciesTab Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface IamPolicy {
  id: string;
  name: string;
  description?: string;
  readOnly: boolean;
  identityCount: number;
  permissionCount: number;
  createdAt: string;
}

export async function getMyPolicies(): Promise<IamPolicy[]> {
  const ids = await ovhGet<string[]>("/iam/policy").catch(() => []);
  const policies: IamPolicy[] = [];
  for (const id of ids.slice(0, 100)) {
    const policy = await ovhGet<IamPolicy>(`/iam/policy/${id}`).catch(() => null);
    if (policy && !policy.readOnly) policies.push(policy);
  }
  return policies;
}

export async function createPolicy(data: { name: string; description?: string }): Promise<IamPolicy | null> {
  return ovhPost<IamPolicy>("/iam/policy", data).catch(() => null);
}

export async function deletePolicy(id: string): Promise<boolean> {
  return ovhDelete(`/iam/policy/${id}`).then(() => true).catch(() => false);
}
