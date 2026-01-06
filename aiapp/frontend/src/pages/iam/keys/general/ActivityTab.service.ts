// IAM / KEYS / HSM - ActivityTab Service
import { ovhGet } from "@/services/api";

export interface HsmActivity {
  id: string;
  type: "login" | "key_operation" | "partition" | "config";
  action: string;
  user: string;
  status: "success" | "failed" | "warning";
  timestamp: string;
  partition?: string;
  details?: string;
}

export async function getHsmActivity(hsmName: string, limit = 100): Promise<HsmActivity[]> {
  return ovhGet<HsmActivity[]>(`/dedicated/nasha/${hsmName}/activity`, { limit }).catch(() => []);
}

export async function getHsmActivityByType(hsmName: string, type: string): Promise<HsmActivity[]> {
  return ovhGet<HsmActivity[]>(`/dedicated/nasha/${hsmName}/activity`, { type }).catch(() => []);
}
