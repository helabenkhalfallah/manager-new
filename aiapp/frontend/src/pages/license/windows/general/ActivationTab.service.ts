// LICENCE / WINDOWS / GENERAL - ActivationTab Service
// ============================================================
// WINDOWS ACTIVATION SERVICE - API isolee
// ============================================================

import { ovhGet, ovhPost } from "@/services/api";

export interface ProductKeyInfo {
  productKey: string;
  expirationDate?: string;
  activationStatus: "activated" | "pending" | "expired" | "error";
}

/** Recupere la cle produit d'une licence Windows */
export async function getWindowsProductKey(licenseId: string): Promise<ProductKeyInfo> {
  return ovhGet<ProductKeyInfo>(`/license/windows/${licenseId}/productKey`);
}

/** Regenere la cle produit d'une licence Windows */
export async function regenerateWindowsProductKey(licenseId: string): Promise<void> {
  return ovhPost(`/license/windows/${licenseId}/productKey/regenerate`, {});
}

/** Verifie le statut d'activation d'une licence Windows */
export async function checkActivationStatus(licenseId: string): Promise<{ activated: boolean; lastCheck: string }> {
  return ovhGet<{ activated: boolean; lastCheck: string }>(`/license/windows/${licenseId}/activation/status`);
}
