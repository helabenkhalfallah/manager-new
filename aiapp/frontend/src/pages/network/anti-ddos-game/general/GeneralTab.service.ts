// ============================================================
// NETWORK / ANTI-DDOS-GAME / GENERAL - Service
// ============================================================

import { ovhGet } from "@/services/api";

export interface GameConfig {
  enabled: boolean;
  profile: string;
  mode: string;
}

export async function getGameConfig(ipId: string): Promise<GameConfig | null> {
  try {
    return await ovhGet<GameConfig>(`/ip/${encodeURIComponent(ipId)}/game`);
  } catch {
    return null;
  }
}
