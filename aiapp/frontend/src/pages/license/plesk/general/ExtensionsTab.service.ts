// LICENCE / PLESK / GENERAL - ExtensionsTab Service
// ============================================================
// PLESK EXTENSIONS SERVICE - API isolee (DUPLIQUEE VOLONTAIREMENT)
// ============================================================

import { ovhGet, ovhPut } from "@/services/api";
import type { PleskExtension } from "../../plesk.types";

/** Recupere les extensions/options d'une licence Plesk */
export async function getExtensions(licenseId: string): Promise<PleskExtension[]> {
  const optionLabels = await ovhGet<string[]>(`/license/plesk/${licenseId}/option`);

  const extensions = await Promise.all(
    optionLabels.map(async (label) => {
      const option = await ovhGet<{ label: string; version: string; releaseDate?: string }>(
        `/license/plesk/${licenseId}/option/${label}`
      );
      return {
        label: option.label,
        version: option.version,
        status: "enabled" as const,
        releaseDate: option.releaseDate,
      };
    })
  );

  return extensions;
}

/** Active une extension Plesk */
export async function enableExtension(licenseId: string, optionLabel: string): Promise<void> {
  await ovhPut(`/license/plesk/${licenseId}/option/${optionLabel}`, { enabled: true });
}

/** Desactive une extension Plesk */
export async function disableExtension(licenseId: string, optionLabel: string): Promise<void> {
  await ovhPut(`/license/plesk/${licenseId}/option/${optionLabel}`, { enabled: false });
}

/** Recupere les options disponibles pour commande */
export async function getAvailableOptions(licenseId: string): Promise<string[]> {
  return ovhGet<string[]>(`/license/plesk/${licenseId}/allowedDestinationIp`);
}
