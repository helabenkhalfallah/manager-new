// ============================================================
// NETWORK / VPN / TUNNELS - Service
// ============================================================

import { ovhGet } from "@/services/api";

export interface Tunnel {
  id: string;
  name: string;
  status: "active" | "inactive" | "error";
  remoteGateway: string;
  localSubnet: string;
  remoteSubnet: string;
}

export async function getTunnels(serviceId: string): Promise<Tunnel[]> {
  if (!serviceId) {
    return [];
  }

  // VPN can be attached to vRack or Dedicated Cloud
  const tunnelIds = await ovhGet<string[]>(`/vrack/${serviceId}/vpn`).catch(() => []);

  const tunnels = await Promise.all(
    tunnelIds.map((id) =>
      ovhGet<Tunnel>(`/vrack/${serviceId}/vpn/${id}`).catch(() => null)
    )
  );

  return tunnels.filter((t): t is Tunnel => t !== null);
}
