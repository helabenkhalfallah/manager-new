// ============================================================
// PUBLIC-CLOUD / CONTAINERS - Types partagés (SEUL fichier mutualisé)
// ============================================================

// ---- Kubernetes ----
export interface Cluster {
  id: string;
  name: string;
  region: string;
  version: string;
  status: string;
  url?: string;
  nodesCount: number;
}

export interface NodePool {
  id: string;
  name: string;
  flavor: string;
  desiredNodes: number;
  currentNodes: number;
  minNodes: number;
  maxNodes: number;
  autoscale: boolean;
  status: string;
}

// ---- Registry ----
export interface Registry {
  id: string;
  name: string;
  region: string;
  status: string;
  url: string;
  size: number;
  createdAt: string;
}

export interface Image {
  id: string;
  name: string;
  tagsCount: number;
  size: number;
  updatedAt: string;
}

export interface RegistryUser {
  id: string;
  user: string;
  email?: string;
}

// ---- Workflows ----
export interface Workflow {
  id: string;
  name: string;
  status: string;
  lastRun?: string;
}
