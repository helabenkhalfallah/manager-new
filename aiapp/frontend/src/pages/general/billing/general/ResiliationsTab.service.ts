// ============================================================
// RESILIATIONS TAB SERVICE - Résiliations de services
// NAV1: general / NAV2: billing / NAV3: renouvellement
// ISOLÉ - Aucune dépendance vers d'autres tabs
// ============================================================

import { ovhGet, ovhPost } from "../../../../services/api";
import type { ServiceResiliation } from "../../billing.types";

// ============ API ============

/** Récupère les services en cours de résiliation */
export async function getResiliations(): Promise<ServiceResiliation[]> {
  const ids = await ovhGet<string[]>("/services");
  if (!ids || ids.length === 0) return [];

  const services = await Promise.all(
    ids.slice(0, 100).map(async (id) => {
      try {
        const service = await ovhGet<{ renew?: { deleteAtExpiration?: boolean } }>(`/services/${id}`);
        if (service.renew?.deleteAtExpiration) {
          const details = await ovhGet<ServiceResiliation>(`/services/${id}`);
          return {
            ...details,
            status: "pending" as const,
            canBeUndone: true,
          };
        }
        return null;
      } catch {
        return null;
      }
    })
  );

  return services.filter((s): s is ServiceResiliation => s !== null);
}

/** Annule une résiliation */
export async function undoResiliation(serviceId: string): Promise<void> {
  await ovhPost(`/services/${serviceId}/renew`, {
    deleteAtExpiration: false,
  });
}
