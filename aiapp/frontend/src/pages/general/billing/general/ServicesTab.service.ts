// ============================================================
// SERVICES TAB SERVICE - Liste des services
// NAV1: general / NAV2: billing / NAV3: renouvellement
// ISOLÉ - Aucune dépendance vers d'autres tabs
// ============================================================

import { ovhGet } from "../../../../services/api";
import type { ServiceRenewal } from "../../billing.types";

// ============ API ============

/** Récupère la liste des services avec infos de renouvellement */
export async function getServices(): Promise<ServiceRenewal[]> {
  const ids = await ovhGet<string[]>("/services");
  if (!ids || ids.length === 0) return [];

  // Limiter à 50 services pour éviter trop de requêtes
  const limitedIds = ids.slice(0, 50);

  const services = await Promise.all(
    limitedIds.map(async (id) => {
      try {
        const service = await ovhGet<ServiceRenewal>(`/services/${id}`);
        return service;
      } catch {
        return null;
      }
    })
  );

  return services
    .filter((s): s is ServiceRenewal => s !== null)
    .sort((a, b) => new Date(a.expirationDate).getTime() - new Date(b.expirationDate).getTime());
}

/** Récupère un service par son ID */
export async function getService(serviceId: string): Promise<ServiceRenewal> {
  return ovhGet(`/services/${serviceId}`);
}
