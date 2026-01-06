// IAM / SETTINGS / TAGS - PoliciesTab Service
import { ovhGet } from "@/services/api";

export interface TagPolicy {
  id: string;
  name: string;
  description?: string;
}

export async function getTagPolicies(tagKey: string): Promise<TagPolicy[]> {
  return ovhGet<TagPolicy[]>(`/iam/tag/${tagKey}/policy`).catch(() => []);
}
