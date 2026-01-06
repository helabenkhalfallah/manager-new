// GENERAL / ACCOUNT / PROFILE / DOCUMENTS / PROOFS - Service
import { ovhGet, ovhPost } from "@/services/api";

export interface Proof {
  id: string;
  type: string;
  status: "pending" | "valid" | "rejected";
  uploadDate: string;
}

export async function getProofs(): Promise<Proof[]> {
  return ovhGet<Proof[]>("/me/document").catch(() => []);
}

export async function uploadProof(file: File, type: string): Promise<void> {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("type", type);
  await ovhPost("/me/document", formData);
}
