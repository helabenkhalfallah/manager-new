// ============================================================
// BARE-METAL / GENERAL - Dashboard Hub Service
// API calls for counts, recent services, and alerts
// ============================================================

import { ovhGet } from "../../../services/api";

// Types
export interface ServiceCount {
  type: "dedicated" | "vps" | "nasha" | "netapp" | "ceph";
  count: number;
  label: string;
}

export interface RecentService {
  type: "Dedicated" | "VPS" | "NAS-HA" | "NetApp" | "Ceph";
  name: string;
  status: "active" | "inactive" | "error";
  region: string;
  lastActivity: string;
  route: string;
}

export interface Alert {
  id: string;
  severity: "warning" | "error" | "info";
  title: string;
  description: string;
  timestamp: string;
  serviceRoute?: string;
}

export interface DashboardData {
  counts: ServiceCount[];
  totalServices: number;
  activeServices: number;
  alertCount: number;
  regionCount: number;
  recentServices: RecentService[];
  alerts: Alert[];
}

// Fetch all service counts in parallel
async function fetchServiceCounts(): Promise<{
  counts: ServiceCount[];
  total: number;
  active: number;
}> {
  const [dedicated, vps, nasha, netapp, ceph] = await Promise.allSettled([
    ovhGet<string[]>("/dedicated/server"),
    ovhGet<string[]>("/vps"),
    ovhGet<string[]>("/dedicated/nasha"),
    ovhGet<string[]>("/storage/netapp"),
    ovhGet<string[]>("/dedicated/ceph"),
  ]);

  const dedicatedCount = dedicated.status === "fulfilled" ? dedicated.value.length : 0;
  const vpsCount = vps.status === "fulfilled" ? vps.value.length : 0;
  const nashaCount = nasha.status === "fulfilled" ? nasha.value.length : 0;
  const netappCount = netapp.status === "fulfilled" ? netapp.value.length : 0;
  const cephCount = ceph.status === "fulfilled" ? ceph.value.length : 0;

  const storageCount = nashaCount + netappCount + cephCount;
  const total = dedicatedCount + vpsCount + storageCount;

  return {
    counts: [
      { type: "dedicated", count: dedicatedCount, label: "Dedicated Servers" },
      { type: "vps", count: vpsCount, label: "VPS" },
      { type: "nasha", count: nashaCount, label: "NAS-HA" },
      { type: "netapp", count: netappCount, label: "NetApp" },
      { type: "ceph", count: cephCount, label: "Ceph" },
    ],
    total,
    active: total, // Assuming all are active for now
  };
}

// Fetch recent services (aggregated from multiple sources)
async function fetchRecentServices(): Promise<RecentService[]> {
  const services: RecentService[] = [];

  try {
    // Fetch dedicated servers
    const dedicatedIds = await ovhGet<string[]>("/dedicated/server");
    for (const id of dedicatedIds.slice(0, 2)) {
      services.push({
        type: "Dedicated",
        name: id,
        status: "active",
        region: "GRA",
        lastActivity: "2 hours ago",
        route: `/bare-metal/dedicated/${id}`,
      });
    }
  } catch {
    // Continue if API fails
  }

  try {
    // Fetch VPS
    const vpsIds = await ovhGet<string[]>("/vps");
    for (const id of vpsIds.slice(0, 1)) {
      services.push({
        type: "VPS",
        name: id,
        status: "active",
        region: "SBG",
        lastActivity: "5 hours ago",
        route: `/bare-metal/vps/${id}`,
      });
    }
  } catch {
    // Continue if API fails
  }

  try {
    // Fetch NAS-HA
    const nashaIds = await ovhGet<string[]>("/dedicated/nasha");
    for (const id of nashaIds.slice(0, 1)) {
      services.push({
        type: "NAS-HA",
        name: id,
        status: "active",
        region: "GRA",
        lastActivity: "1 day ago",
        route: `/bare-metal/nasha/${id}`,
      });
    }
  } catch {
    // Continue if API fails
  }

  try {
    // Fetch NetApp
    const netappIds = await ovhGet<string[]>("/storage/netapp");
    for (const id of netappIds.slice(0, 1)) {
      services.push({
        type: "NetApp",
        name: id,
        status: "active",
        region: "RBX",
        lastActivity: "3 days ago",
        route: `/bare-metal/netapp/${id}`,
      });
    }
  } catch {
    // Continue if API fails
  }

  return services.slice(0, 5);
}

// Fetch alerts from notifications
async function fetchAlerts(): Promise<Alert[]> {
  const alerts: Alert[] = [];

  try {
    // Try to fetch notifications
    const notifications = await ovhGet<Array<{
      id: string;
      date: string;
      description: string;
      level: string;
    }>>("/me/notifications?limit=5");

    for (const notif of notifications.slice(0, 5)) {
      const severity = notif.level === "error" ? "error" :
                       notif.level === "warning" ? "warning" : "info";
      alerts.push({
        id: notif.id,
        severity,
        title: notif.description,
        description: notif.description,
        timestamp: notif.date,
      });
    }
  } catch {
    // Return mock alerts if API unavailable
    // In production, would return empty array
  }

  return alerts;
}

// Main function to get all dashboard data
export async function getDashboardData(): Promise<DashboardData> {
  const [countsData, recentServices, alerts] = await Promise.all([
    fetchServiceCounts(),
    fetchRecentServices(),
    fetchAlerts(),
  ]);

  // Calculate unique regions (simplified)
  const regions = new Set(recentServices.map(s => s.region));

  return {
    counts: countsData.counts,
    totalServices: countsData.total,
    activeServices: countsData.active,
    alertCount: alerts.length,
    regionCount: Math.max(regions.size, 1),
    recentServices,
    alerts,
  };
}

// Legacy export for backwards compatibility
export async function getBareMetalSummary(): Promise<ServiceCount[]> {
  const data = await getDashboardData();
  return data.counts;
}
