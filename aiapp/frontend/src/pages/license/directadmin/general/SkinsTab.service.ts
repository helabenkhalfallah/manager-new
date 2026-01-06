// LICENCE / DIRECTADMIN / GENERAL - SkinsTab Service
// ============================================================
// DIRECTADMIN SKINS SERVICE - API isolee (DUPLIQUEE VOLONTAIREMENT)
// ============================================================

import { ovhGet, ovhPut } from "@/services/api";
import type { DirectAdminSkin } from "../../directadmin.types";

/** Recupere la liste des skins disponibles pour une licence DirectAdmin */
export async function getSkins(licenseId: string): Promise<DirectAdminSkin[]> {
  const options = await ovhGet<DirectAdminOption[]>(`/license/directadmin/${licenseId}/option`);

  // Filter skin options and transform to DirectAdminSkin format
  const skinOptions = options.filter(opt => opt.label.toLowerCase().includes("skin"));

  return skinOptions.map(opt => ({
    name: opt.label,
    description: opt.version || "",
    isActive: opt.canBeDeleted === false, // Active skins typically can't be deleted
  }));
}

/** Active un skin pour une licence DirectAdmin */
export async function activateSkin(licenseId: string, skinName: string): Promise<void> {
  await ovhPut(`/license/directadmin/${licenseId}`, {
    skin: skinName,
  });
}

/** Interface interne pour les options de licence */
interface DirectAdminOption {
  label: string;
  version?: string;
  canBeDeleted: boolean;
}
