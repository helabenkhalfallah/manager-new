// ============================================================
// PRIVATE-CLOUD / STORAGE - Types partages
// ============================================================

export interface NasHaService {
  serviceName: string;
  ip: string;
  datacenter: string;
  zpoolSize: number;
  zpoolCapacity: number;
  protocol: "NFS" | "CIFS" | "NFS_CIFS";
  customName?: string;
}

export interface NasHaPartition {
  partitionName: string;
  size: number;
  protocol: "NFS" | "CIFS" | "NFS_CIFS";
  partitionDescription?: string;
}

export interface NasHaSnapshot {
  snapshotId: string;
  creationDate: string;
  type: "manual" | "automatic";
}

export interface NasHaAccess {
  ip: string;
  type: "readonly" | "readwrite";
}

export interface NasHaTask {
  taskId: number;
  operation: string;
  status: "todo" | "doing" | "done" | "error";
  todoDate: string;
  doneDate?: string;
}
