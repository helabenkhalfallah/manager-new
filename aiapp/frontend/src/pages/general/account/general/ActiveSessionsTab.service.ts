// GENERAL / ACCOUNT / SECURITY / SESSIONS / ACTIVE - Service
import { ovhGet, ovhDelete } from "@/services/api";

export interface ActiveSession {
  id: string;
  ip: string;
  userAgent: string;
  lastActivity: string;
  current: boolean;
  location?: string;
}

export async function getActiveSessions(): Promise<ActiveSession[]> {
  return ovhGet<ActiveSession[]>("/me/session/active").catch(() => []);
}

export async function revokeSession(id: string): Promise<void> {
  await ovhDelete("/me/session/" + id);
}

export async function revokeAllSessions(): Promise<void> {
  await ovhDelete("/me/session/all");
}
