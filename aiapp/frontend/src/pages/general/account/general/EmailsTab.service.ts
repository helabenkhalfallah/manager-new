// GENERAL / ACCOUNT / PROFILE / COMMUNICATIONS / EMAILS - Service
import { ovhGet } from "@/services/api";

export interface Email {
  id: string;
  subject: string;
  date: string;
  type: "commercial" | "technical" | "billing";
  read: boolean;
}

export async function getEmails(): Promise<Email[]> {
  return ovhGet<Email[]>("/me/notification/email").catch(() => []);
}
