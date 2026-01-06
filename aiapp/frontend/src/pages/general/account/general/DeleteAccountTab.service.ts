// GENERAL / ACCOUNT / PROFILE / EXPERT - DeleteAccountTab Service
import { ovhGet, ovhPost } from "@/services/api";

export interface AccountDeletionStatus {
  canDelete: boolean;
  blockers: string[];
  pendingServices: string[];
  pendingOrders: string[];
  pendingInvoices: string[];
}

export interface DeletionRequest {
  id: string;
  status: "pending" | "processing" | "completed" | "cancelled";
  requestDate: string;
  scheduledDate: string;
}

export async function getDeletionStatus(): Promise<AccountDeletionStatus> {
  return ovhGet<AccountDeletionStatus>("/me/deletion/status").catch(() => ({
    canDelete: false,
    blockers: [],
    pendingServices: [],
    pendingOrders: [],
    pendingInvoices: [],
  }));
}

export async function getDeletionRequest(): Promise<DeletionRequest | null> {
  return ovhGet<DeletionRequest>("/me/deletion/request").catch(() => null);
}

export async function requestAccountDeletion(): Promise<DeletionRequest> {
  return ovhPost<DeletionRequest>("/me/deletion/request", {});
}

export async function cancelDeletionRequest(): Promise<void> {
  return ovhPost("/me/deletion/request/cancel", {});
}
