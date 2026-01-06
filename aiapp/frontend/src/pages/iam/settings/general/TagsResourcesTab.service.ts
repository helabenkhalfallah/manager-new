// IAM / SETTINGS / TAGS - ResourcesTab Service
import { ovhGet } from "@/services/api";

export interface TaggedResource {
  id: string;
  type: string;
  tagValue: string;
}

export async function getTaggedResources(tagKey: string): Promise<TaggedResource[]> {
  return ovhGet<TaggedResource[]>(`/iam/tag/${tagKey}/resource`).catch(() => []);
}
