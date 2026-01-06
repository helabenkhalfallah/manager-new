// ============================================================
// NETWORK / GENERAL - Service Dashboard
// ============================================================

import { ovhGet } from "@/services/api";

export interface NetworkSummary {
  ipsCount: number;
  vrackCount: number;
  loadBalancersCount: number;
  cdnCount: number;
  ovhcloudConnectCount: number;
  antiDdosCount: number;
}

export async function getNetworkSummary(): Promise<NetworkSummary> {
  const [ips, vracks, loadBalancers, cdn, ovhcloudConnect] = await Promise.allSettled([
    ovhGet<string[]>("/ip"),
    ovhGet<string[]>("/vrack"),
    ovhGet<string[]>("/ipLoadbalancing"),
    ovhGet<string[]>("/cdn/dedicated"),
    ovhGet<string[]>("/ovhCloudConnect"),
  ]);

  return {
    ipsCount: ips.status === "fulfilled" ? ips.value.length : 0,
    vrackCount: vracks.status === "fulfilled" ? vracks.value.length : 0,
    loadBalancersCount: loadBalancers.status === "fulfilled" ? loadBalancers.value.length : 0,
    cdnCount: cdn.status === "fulfilled" ? cdn.value.length : 0,
    ovhcloudConnectCount: ovhcloudConnect.status === "fulfilled" ? ovhcloudConnect.value.length : 0,
    antiDdosCount: 0, // Protection incluse par défaut
  };
}
