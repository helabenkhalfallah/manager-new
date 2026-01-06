// ============================================================
// STORAGE TYPES - Block, Object, Archive, Snapshots, Backups
// ============================================================

// Block Storage
export interface Volume {
  id: string;
  name: string;
  region: string;
  size: number;
  status: "available" | "in-use" | "error" | "creating" | "deleting";
  type: "classic" | "high-speed";
  attachedTo?: string;
  creationDate: string;
}

// Object Storage
export interface Container {
  name: string;
  region: string;
  storedObjects: number;
  storedBytes: number;
  isPublic: boolean;
}

export interface StorageObject {
  name: string;
  size: number;
  contentType: string;
  lastModified: string;
}

// Archive (Cold Storage)
export interface Archive {
  id: string;
  name: string;
  region: string;
  size: number;
  status: "active" | "restoring" | "archived";
  creationDate: string;
}

// Snapshots
export interface Snapshot {
  id: string;
  name: string;
  region: string;
  size: number;
  status: "available" | "creating" | "error";
  volumeId: string;
  creationDate: string;
}

// Backups
export interface Backup {
  id: string;
  name: string;
  region: string;
  size: number;
  status: "available" | "creating" | "error";
  instanceId: string;
  creationDate: string;
}
