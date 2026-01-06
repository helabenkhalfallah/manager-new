// GENERAL / ACCOUNT / SECURITY / AUTH / 2FA - Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface TwoFaStatus {
  enabled: boolean;
  method?: "sms" | "totp" | "u2f";
  backupCodesRemaining?: number;
  smsDevices?: number;
  totpDevices?: number;
  u2fDevices?: number;
}

export async function getTwoFaStatus(): Promise<TwoFaStatus> {
  // Check each 2FA type separately
  const [sms, totp, u2f, backupCodes] = await Promise.all([
    ovhGet<string[]>("/me/accessRestriction/sms").catch(() => []),
    ovhGet<string[]>("/me/accessRestriction/totp").catch(() => []),
    ovhGet<string[]>("/me/accessRestriction/u2f").catch(() => []),
    ovhGet<{ remaining?: number }>("/me/accessRestriction/backupCode").catch(() => ({})),
  ]);

  const hasSms = sms.length > 0;
  const hasTotp = totp.length > 0;
  const hasU2f = u2f.length > 0;
  const enabled = hasSms || hasTotp || hasU2f;

  return {
    enabled,
    method: hasTotp ? "totp" : hasSms ? "sms" : hasU2f ? "u2f" : undefined,
    backupCodesRemaining: backupCodes.remaining,
    smsDevices: sms.length,
    totpDevices: totp.length,
    u2fDevices: u2f.length,
  };
}

export async function enableTotp(code: string): Promise<void> {
  await ovhPost("/me/auth/2fa/totp/validate", { code });
}

export async function disableTwoFa(type: "sms" | "totp" | "u2f", id: string): Promise<void> {
  await ovhDelete(`/me/accessRestriction/${type}/${id}`);
}

export async function generateTotpSecret(): Promise<{ secret: string; qrCode: string }> {
  return ovhGet<{ secret: string; qrCode: string }>("/me/auth/2fa/totp/setup");
}
