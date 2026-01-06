// ============================================================
// NETWORK / VPN / GENERAL - Service
// ============================================================

import { ovhGet } from "@/services/api";

export interface TunnelDetails {
  id: string;
  name: string;
  status: string;
  remoteGateway: string;
  localSubnet: string;
  remoteSubnet: string;
  ikeVersion: string;
  encryption: string;
  integrity: string;
  dhGroup: number;
}

export async function getTunnelDetails(serviceId: string, tunnelId: string): Promise<TunnelDetails | null> {
  try {
    return await ovhGet<TunnelDetails>(`/vrack/${serviceId}/vpn/${tunnelId}`);
  } catch {
    return null;
  }
}
