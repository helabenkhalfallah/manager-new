// GENERAL / ACCOUNT / PROFILE / COMMUNICATIONS / GDPR - Service
import { ovhGet, ovhPost } from "@/services/api";

export interface GdprRequest {
  id: string;
  type: "export" | "delete";
  status: "pending" | "processing" | "completed";
  date: string;
  downloadUrl?: string;
}

export async function getGdprRequests(): Promise<GdprRequest[]> {
  return ovhGet<GdprRequest[]>("/me/gdpr/request").catch(() => []);
}

export async function requestDataExport(): Promise<void> {
  await ovhPost("/me/gdpr/export", {});
}

export async function requestDataDeletion(): Promise<void> {
  await ovhPost("/me/gdpr/delete", {});
}
