// ============================================================
// VOUCHERS TAB SERVICE - Service ISOLÉ (DÉFACTORISÉ)
// Purchase Orders (Bons de commande)
// ============================================================

import { ovhGet } from "../../../../services/api";

// ============ TYPES ============

export interface PurchaseOrder {
  id: string;
  reference: string;
  creationDate: string;
  startDate: string;
  endDate: string;
  status: "active" | "inactive" | "disabled";
}

// Legacy type alias for compatibility
export interface Voucher {
  balance: { currencyCode: string; text: string; value: number };
  bill?: string;
  creationDate: string;
  expirationDate: string;
  lastUpdate: string;
  productId?: string;
  usedAmount: { currencyCode: string; text: string; value: number };
  validity: string;
  voucherAccount: string;
}

// ============ HELPERS ============

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
}

export function formatAmount(amount: { text: string; value: number }): string {
  return amount.text || `${amount.value.toFixed(2)} €`;
}

// ============ PURCHASE ORDERS API ============

export async function getPurchaseOrderIds(): Promise<string[]> {
  return ovhGet<string[]>("/me/billing/purchaseOrder").catch(() => []);
}

export async function getPurchaseOrder(id: string): Promise<PurchaseOrder | null> {
  return ovhGet<PurchaseOrder>(`/me/billing/purchaseOrder/${encodeURIComponent(id)}`).catch(() => null);
}

export async function getPurchaseOrders(): Promise<PurchaseOrder[]> {
  const ids = await getPurchaseOrderIds();
  if (!Array.isArray(ids) || ids.length === 0) return [];
  const orders = await Promise.all(ids.map((id) => getPurchaseOrder(id)));
  return orders.filter((o): o is PurchaseOrder => o !== null);
}

// ============ LEGACY ALIASES ============

export async function getVoucherAccountIds(): Promise<string[]> {
  return getPurchaseOrderIds();
}

export async function getVouchers(): Promise<Voucher[]> {
  // Return empty - legacy endpoint no longer exists
  return [];
}

export async function getVoucherAccounts(): Promise<Voucher[]> {
  return getVouchers();
}
