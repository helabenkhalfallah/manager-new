// GENERAL / ACCOUNT / PROFILE / CONTACTS / SENT - Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface SentRequest {
  id: string;
  toNic: string;
  serviceName: string;
  type: "admin" | "tech" | "billing";
  date: string;
  status: "pending" | "accepted" | "refused";
}

export async function getSentRequests(): Promise<SentRequest[]> {
  return ovhGet<SentRequest[]>("/me/contact/request/sent").catch(() => []);
}

export async function cancelRequest(id: string): Promise<void> {
  await ovhDelete("/me/contact/request/" + id);
}
