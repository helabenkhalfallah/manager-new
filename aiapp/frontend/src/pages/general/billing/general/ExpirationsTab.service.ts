// ============================================================
// EXPIRATIONS TAB SERVICE - Services arrivant à expiration
// NAV1: general / NAV2: billing / NAV3: renouvellement
// ISOLÉ - Aucune dépendance vers d'autres tabs
// ============================================================

import { ovhGet } from "../../../../services/api";
import type { ServiceRenewal } from "../../billing.types";

// ============ API ============

/** Récupère les services arrivant à expiration (90 jours) */
export async function getExpiringServices(): Promise<ServiceRenewal[]> {
  const ids = await ovhGet<string[]>("/services");
  if (!ids || ids.length === 0) return [];

  const now = new Date();
  const in90Days = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);

  const services = await Promise.all(
    ids.slice(0, 100).map(async (id) => {
      try {
        const service = await ovhGet<ServiceRenewal>(`/services/${id}`);
        return service;
      } catch {
        return null;
      }
    })
  );

  return services
    .filter((s): s is ServiceRenewal => {
      if (!s) return false;
      const expDate = new Date(s.expirationDate);
      return expDate <= in90Days;
    })
    .sort((a, b) => new Date(a.expirationDate).getTime() - new Date(b.expirationDate).getTime());
}
