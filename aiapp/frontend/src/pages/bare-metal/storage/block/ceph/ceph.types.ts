// ============================================================
// BARE-METAL / STOCKAGE / CEPH - Types partagés
// ============================================================

export interface CephCluster {
  id: string;
  serviceName: string;
  status: string;
  region: string;
  version: string;
  size: number;
}

export interface CephHealth {
  status: string;
  details: string[];
  osdUp: number;
  osdTotal: number;
  monUp: number;
  monTotal: number;
}

export interface CephPool {
  id: string;
  name: string;
  size: number;
  usedSize: number;
  minActiveReplicas: number;
  poolType: string;
}

export interface CephUser {
  id: string;
  name: string;
  key: string;
  caps: string[];
}

export interface CephTask {
  id: string;
  function: string;
  status: string;
  createdAt: string;
  finishedAt?: string;
}
