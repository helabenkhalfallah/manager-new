// IAM / KEYS / HSM - PartitionsTab Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface HsmPartition {
  name: string;
  label: string;
  serialNumber: string;
  state: "active" | "inactive";
  usedSlots: number;
  totalSlots: number;
}

export async function getHsmPartitions(hsmName: string): Promise<HsmPartition[]> {
  const names = await ovhGet<string[]>(`/dedicated/nasha/${hsmName}/partition`).catch(() => []);
  const partitions: HsmPartition[] = [];
  for (const name of names.slice(0, 20)) {
    const partition = await ovhGet<HsmPartition>(`/dedicated/nasha/${hsmName}/partition/${name}`).catch(() => null);
    if (partition) partitions.push(partition);
  }
  return partitions;
}

export async function createPartition(hsmName: string, label: string): Promise<HsmPartition | null> {
  return ovhPost<HsmPartition>(`/dedicated/nasha/${hsmName}/partition`, { label }).catch(() => null);
}

export async function deletePartition(hsmName: string, partitionName: string): Promise<boolean> {
  return ovhDelete(`/dedicated/nasha/${hsmName}/partition/${partitionName}`).then(() => true).catch(() => false);
}
