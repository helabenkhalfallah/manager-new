// ============================================================
// PUBLIC-CLOUD / QUANTUM - Types partagés (SEUL fichier mutualisé)
// ============================================================

export interface QuantumNotebook {
  id: string;
  name: string;
  status: string;
  region: string;
  createdAt: string;
}

export interface QuantumJob {
  id: string;
  name: string;
  status: string;
  backend: string;
  createdAt: string;
  completedAt?: string;
}
