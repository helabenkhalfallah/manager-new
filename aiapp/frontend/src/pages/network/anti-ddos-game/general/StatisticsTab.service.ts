// ============================================================
// NETWORK / ANTI-DDOS-GAME / STATISTIQUES - Service
// ============================================================

import { ovhGet } from "@/services/api";

export interface GameStats {
  attacksBlocked: number;
  packetsFiltered: number;
  peakBandwidth: number;
  lastAttack?: string;
}

export async function getGameStats(ipId: string): Promise<GameStats> {
  const stats = await ovhGet<{
    numberOfAttacks?: number;
    traffic?: { peak?: number };
  }>(`/ip/${encodeURIComponent(ipId)}/game/stats`).catch(() => ({}));

  return {
    attacksBlocked: stats.numberOfAttacks || 0,
    packetsFiltered: 0,
    peakBandwidth: stats.traffic?.peak || 0,
  };
}
