// IAM / POLICIES / GENERAL - OvhPoliciesTab Service
import { ovhGet } from "@/services/api";

export interface IamPolicy {
  id: string;
  name: string;
  description?: string;
  readOnly: boolean;
  permissionCount: number;
  createdAt: string;
}

export async function getOvhPolicies(): Promise<IamPolicy[]> {
  const ids = await ovhGet<string[]>("/iam/policy").catch(() => []);
  const policies: IamPolicy[] = [];
  for (const id of ids.slice(0, 100)) {
    const policy = await ovhGet<IamPolicy>(`/iam/policy/${id}`).catch(() => null);
    if (policy && policy.readOnly) policies.push(policy);
  }
  return policies;
}
