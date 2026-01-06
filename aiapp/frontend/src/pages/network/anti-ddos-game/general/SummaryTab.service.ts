// ============================================================
// NETWORK / ANTI-DDOS-GAME / RECAPITULATIF - Service
// ============================================================

import { ovhGet } from "@/services/api";

export interface GameProtection {
  ipAddress: string;
  profile: string;
  enabled: boolean;
  lastAttack?: string;
}

export async function getGameProtections(): Promise<GameProtection[]> {
  // Get all IPs with Game protection
  const ips = await ovhGet<string[]>("/ip").catch(() => []);

  const protections: GameProtection[] = [];

  for (const ip of ips.slice(0, 20)) {
    const game = await ovhGet<{ enabled: boolean; profile?: string }>(`/ip/${encodeURIComponent(ip)}/game`).catch(() => null);
    if (game && game.enabled) {
      protections.push({
        ipAddress: ip,
        profile: game.profile || "custom",
        enabled: game.enabled,
      });
    }
  }

  return protections;
}
