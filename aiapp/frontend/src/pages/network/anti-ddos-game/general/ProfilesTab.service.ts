// ============================================================
// NETWORK / ANTI-DDOS-GAME / PROFILS - Service
// ============================================================

import { ovhGet, ovhPut } from "@/services/api";

export interface GameProfile {
  profile: string;
}

export async function getActiveProfile(ipId: string): Promise<string> {
  const game = await ovhGet<{ profile?: string }>(`/ip/${encodeURIComponent(ipId)}/game`).catch(() => ({}));
  return game.profile || "custom";
}

export async function setProfile(ipId: string, profile: string): Promise<void> {
  await ovhPut(`/ip/${encodeURIComponent(ipId)}/game`, { profile });
}
