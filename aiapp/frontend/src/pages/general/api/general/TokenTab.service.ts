// ============================================================
// TOKEN TAB SERVICE - Gestion des tokens API
// NAV1: general / NAV2: api / NAV3: token
// ISOLÉ - Aucune dépendance vers d'autres tabs
// ============================================================

import { ovhGet, ovhDelete } from "../../../../services/api";
import type { ApiCredential } from "../../api.types";

// ============ API ============

/** Récupère la liste des credentials API */
export async function getCredentials(): Promise<ApiCredential[]> {
  const ids = await ovhGet<number[]>("/me/api/credential");
  const credentials = await Promise.all(
    ids.map((id) => ovhGet<ApiCredential>(`/me/api/credential/${id}`))
  );
  return credentials.sort((a, b) =>
    new Date(b.creation).getTime() - new Date(a.creation).getTime()
  );
}

/** Récupère un credential par son ID */
export async function getCredential(credentialId: number): Promise<ApiCredential> {
  return ovhGet(`/me/api/credential/${credentialId}`);
}

/** Révoque un credential */
export async function revokeCredential(credentialId: number): Promise<void> {
  await ovhDelete(`/me/api/credential/${credentialId}`);
}
