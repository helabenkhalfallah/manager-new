// IAM / SETTINGS / SSO - SamlTab Service
import { ovhGet, ovhPut } from "@/services/api";

export interface SamlConfig {
  entityId: string;
  ssoUrl: string;
  certificate: string;
  signatureAlgorithm: string;
  nameIdFormat: string;
}

export async function getSamlConfig(providerId: string): Promise<SamlConfig | null> {
  return ovhGet<SamlConfig>(`/me/identity/provider/${providerId}/saml`).catch(() => null);
}

export async function updateSamlConfig(providerId: string, data: Partial<SamlConfig>): Promise<SamlConfig | null> {
  return ovhPut<SamlConfig>(`/me/identity/provider/${providerId}/saml`, data).catch(() => null);
}
