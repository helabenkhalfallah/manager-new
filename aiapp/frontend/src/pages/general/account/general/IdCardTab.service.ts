// GENERAL / ACCOUNT / PROFILE / DOCUMENTS / IDCARD - Service
import { ovhGet, ovhPost } from "@/services/api";

export interface IdCard {
  status: "none" | "pending" | "valid" | "rejected";
  expirationDate?: string;
  type?: string;
}

export async function getIdCard(): Promise<IdCard> {
  return ovhGet<IdCard>("/me/document/identity").catch(() => ({ status: "none" }));
}

export async function uploadIdCard(file: File): Promise<void> {
  const formData = new FormData();
  formData.append("file", file);
  await ovhPost("/me/document/identity", formData);
}
