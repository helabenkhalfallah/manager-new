// ============================================================
// DEBTS TAB SERVICE - Gestion des dettes
// NAV1: general / NAV2: billing / NAV3: facturation
// ISOLÉ - Aucune dépendance vers d'autres tabs
// ============================================================

import { ovhGet } from "../../../../services/api";
import type { DebtAccount, Debt } from "../../billing.types";

// ============ API ============

/** Récupère le compte de dettes */
export async function getDebtAccount(): Promise<DebtAccount> {
  return ovhGet("/me/debtAccount");
}

/** Récupère la liste des dettes */
export async function getDebts(): Promise<Debt[]> {
  const ids = await ovhGet<number[]>("/me/debtAccount/debt");
  if (!ids || ids.length === 0) return [];

  const debts = await Promise.all(
    ids.map((id) => ovhGet<Debt>(`/me/debtAccount/debt/${id}`))
  );
  return debts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/** Récupère une dette par son ID */
export async function getDebt(debtId: number): Promise<Debt> {
  return ovhGet(`/me/debtAccount/debt/${debtId}`);
}
