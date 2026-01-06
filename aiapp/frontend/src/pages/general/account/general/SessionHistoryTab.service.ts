// GENERAL / ACCOUNT / SECURITY / SESSIONS / HISTORY - Service
import { ovhGet } from "@/services/api";

export interface SessionHistory {
  id: string;
  ip: string;
  userAgent: string;
  date: string;
  action: "login" | "logout" | "revoked";
  success: boolean;
}

export async function getSessionHistory(): Promise<SessionHistory[]> {
  return ovhGet<SessionHistory[]>("/me/session/history").catch(() => []);
}
