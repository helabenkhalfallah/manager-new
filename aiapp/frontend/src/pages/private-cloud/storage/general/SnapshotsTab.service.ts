// ============================================================
// PRIVATE-CLOUD / STORAGE / SNAPSHOTS - Service
// ============================================================

import { ovhGet } from "@/services/api";

export interface Snapshot {
  snapshotId: string;
  partitionName: string;
  creationDate: string;
  type: "manual" | "automatic";
}

export async function getSnapshots(serviceId: string): Promise<Snapshot[]> {
  // Get all partitions first
  const partitions = await ovhGet<string[]>(`/dedicated/nasha/${serviceId}/partition`);

  // Get snapshots for each partition
  const allSnapshots: Snapshot[] = [];

  for (const partitionName of partitions) {
    const snapshotIds = await ovhGet<string[]>(
      `/dedicated/nasha/${serviceId}/partition/${partitionName}/snapshot`
    ).catch(() => []);

    for (const snapshotId of snapshotIds) {
      const snapshot = await ovhGet<{ type: string; creationDate: string }>(
        `/dedicated/nasha/${serviceId}/partition/${partitionName}/snapshot/${snapshotId}`
      ).catch(() => null);

      if (snapshot) {
        allSnapshots.push({
          snapshotId,
          partitionName,
          creationDate: snapshot.creationDate,
          type: snapshot.type as "manual" | "automatic",
        });
      }
    }
  }

  return allSnapshots.sort(
    (a, b) => new Date(b.creationDate).getTime() - new Date(a.creationDate).getTime()
  );
}
