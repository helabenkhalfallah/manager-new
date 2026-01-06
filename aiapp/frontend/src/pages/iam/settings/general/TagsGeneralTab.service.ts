// IAM / SETTINGS / TAGS - GeneralTab Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface IamTag {
  key: string;
  values: string[];
  resourceCount: number;
}

export async function getTags(): Promise<IamTag[]> {
  return ovhGet<IamTag[]>("/iam/tag").catch(() => []);
}

export async function createTag(key: string, values: string[]): Promise<IamTag | null> {
  return ovhPost<IamTag>("/iam/tag", { key, values }).catch(() => null);
}

export async function deleteTag(key: string): Promise<boolean> {
  return ovhDelete(`/iam/tag/${key}`).then(() => true).catch(() => false);
}
