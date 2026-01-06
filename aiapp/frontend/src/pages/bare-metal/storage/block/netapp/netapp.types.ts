// ============================================================
// BARE-METAL / STOCKAGE / BLOCK NETAPP - Types partagés
// ============================================================

export interface BlockNetappService {
  id: string;
  serviceName: string;
  status: string;
  region: string;
  size: number;
}

export interface BlockVolume {
  id: string;
  name: string;
  size: number;
  usedSize: number;
  protocol: string;
  status: string;
}

export interface BlockSnapshot {
  id: string;
  name: string;
  volumeId: string;
  size: number;
  createdAt: string;
}

export interface BlockAcl {
  id: string;
  ip: string;
  permission: "ro" | "rw";
}

export interface BlockPolicy {
  id: string;
  name: string;
  schedule: string;
  retention: number;
}
