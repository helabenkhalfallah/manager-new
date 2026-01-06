// IAM / POLICIES / GENERAL - ResourceGroupsTab Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface ResourceGroup {
  id: string;
  name: string;
  owner: string;
  readOnly: boolean;
  resourceCount: number;
  resources?: string[];
  createdAt: string;
}

export async function getResourceGroups(): Promise<ResourceGroup[]> {
  const ids = await ovhGet<string[]>("/iam/resourceGroup").catch(() => []);
  const groups: ResourceGroup[] = [];
  for (const id of ids.slice(0, 100)) {
    const group = await ovhGet<ResourceGroup>(`/iam/resourceGroup/${id}`).catch(() => null);
    if (group) groups.push(group);
  }
  return groups;
}

export async function createResourceGroup(data: { name: string }): Promise<ResourceGroup | null> {
  return ovhPost<ResourceGroup>("/iam/resourceGroup", data).catch(() => null);
}

export async function deleteResourceGroup(id: string): Promise<boolean> {
  return ovhDelete(`/iam/resourceGroup/${id}`).then(() => true).catch(() => false);
}
