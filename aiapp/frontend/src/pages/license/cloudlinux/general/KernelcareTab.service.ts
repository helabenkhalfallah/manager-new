// LICENCE / CLOUDLINUX / GENERAL - KernelcareTab Service
// ============================================================
// CLOUDLINUX KERNELCARE SERVICE - API calls (isolated)
// ============================================================

import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface KernelcareStatus {
  enabled: boolean;
  version?: string;
  lastUpdate?: string;
  patchLevel?: string;
}

/** Get KernelCare status for a CloudLinux license */
export async function getKernelcareStatus(licenseId: string): Promise<KernelcareStatus> {
  try {
    const data = await ovhGet<KernelcareStatus>(
      `/license/cloudLinux/${licenseId}/option/KERNEL_CARE`
    );
    return {
      enabled: true,
      ...data,
    };
  } catch {
    // If 404 or error, KernelCare is not enabled
    return { enabled: false };
  }
}

/** Enable KernelCare for a CloudLinux license */
export async function enableKernelcare(licenseId: string): Promise<void> {
  await ovhPost(`/license/cloudLinux/${licenseId}/option`, {
    label: "KERNEL_CARE",
  });
}

/** Disable KernelCare for a CloudLinux license */
export async function disableKernelcare(licenseId: string): Promise<void> {
  await ovhDelete(`/license/cloudLinux/${licenseId}/option/KERNEL_CARE`);
}

/** Get KernelCare registration key */
export async function getKernelcareKey(licenseId: string): Promise<string> {
  const data = await ovhGet<{ key: string }>(
    `/license/cloudLinux/${licenseId}/option/KERNEL_CARE/key`
  );
  return data.key;
}

/** Get available options for a CloudLinux license */
export async function getAvailableOptions(licenseId: string): Promise<string[]> {
  return ovhGet<string[]>(`/license/cloudLinux/${licenseId}/allowedDestinationIp`);
}
