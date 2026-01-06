// ============================================================
// NETWORK / VPN - Types partages
// ============================================================

export interface VpnTunnel {
  id: string;
  name: string;
  status: "active" | "inactive" | "error";
  remoteGateway: string;
  localSubnet: string;
  remoteSubnet: string;
  createdAt: string;
}

export interface VpnConfig {
  psk: string;
  ikeVersion: "ikev1" | "ikev2";
  encryption: string;
  dh: number;
}

export interface VpnLog {
  timestamp: string;
  level: "info" | "warning" | "error";
  message: string;
}
