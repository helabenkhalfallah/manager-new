// ============================================================
// NETWORK / VPN / LOGS - Service
// ============================================================

export interface VpnLog {
  timestamp: string;
  level: "info" | "warning" | "error";
  message: string;
}

export async function getLogs(_serviceId: string): Promise<VpnLog[]> {
  // VPN logs would typically come from a dedicated logging service
  // Placeholder implementation
  return [
    {
      timestamp: new Date().toISOString(),
      level: "info",
      message: "Tunnel established successfully",
    },
    {
      timestamp: new Date(Date.now() - 60000).toISOString(),
      level: "info",
      message: "IKE negotiation completed",
    },
    {
      timestamp: new Date(Date.now() - 120000).toISOString(),
      level: "warning",
      message: "DPD timeout, retrying...",
    },
  ];
}
