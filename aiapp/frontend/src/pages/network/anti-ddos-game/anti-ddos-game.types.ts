// ============================================================
// NETWORK / ANTI-DDOS-GAME - Types partages
// ============================================================

export interface GameProtection {
  ipAddress: string;
  profile: GameProfile;
  enabled: boolean;
  lastAttack?: string;
}

export type GameProfile =
  | "minecraft"
  | "ark"
  | "cs2"
  | "rust"
  | "fivem"
  | "valheim"
  | "terraria"
  | "custom";

export interface GameRule {
  id: string;
  protocol: "tcp" | "udp";
  port: number;
  action: "allow" | "block";
}

export interface GameStats {
  attacksBlocked: number;
  packetsFiltered: number;
  lastAttackDate?: string;
  peakBandwidth: number;
}
