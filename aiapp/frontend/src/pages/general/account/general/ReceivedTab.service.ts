// GENERAL / ACCOUNT / PROFILE / CONTACTS / RECEIVED - Service
import { ovhGet, ovhPost } from "@/services/api";

export interface ContactRequest {
  id: string;
  fromNic: string;
  serviceName: string;
  type: "admin" | "tech" | "billing";
  date: string;
  status: "pending" | "accepted" | "refused";
}

export async function getReceivedRequests(): Promise<ContactRequest[]> {
  return ovhGet<ContactRequest[]>("/me/contact/request/received").catch(() => []);
}

export async function acceptRequest(id: string): Promise<void> {
  await ovhPost("/me/contact/request/" + id + "/accept", {});
}

export async function refuseRequest(id: string): Promise<void> {
  await ovhPost("/me/contact/request/" + id + "/refuse", {});
}
