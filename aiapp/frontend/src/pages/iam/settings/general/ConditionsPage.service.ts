// IAM / SETTINGS / CONDITIONS - ConditionsPage Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface IamCondition {
  id: string;
  name: string;
  description?: string;
  type: "ip" | "time" | "custom";
  expression: string;
  policyCount: number;
  createdAt: string;
}

export async function getConditions(): Promise<IamCondition[]> {
  return ovhGet<IamCondition[]>("/iam/policy/condition").catch(() => []);
}

export async function createCondition(data: { name: string; type: string; expression: string }): Promise<IamCondition | null> {
  return ovhPost<IamCondition>("/iam/policy/condition", data).catch(() => null);
}

export async function deleteCondition(id: string): Promise<boolean> {
  return ovhDelete(`/iam/policy/condition/${id}`).then(() => true).catch(() => false);
}
