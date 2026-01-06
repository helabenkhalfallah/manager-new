// IAM / SETTINGS / SSO - OidcTab Service
import { ovhGet, ovhPut } from "@/services/api";

export interface OidcConfig {
  clientId: string;
  clientSecret?: string;
  issuerUrl: string;
  redirectUri: string;
  scopes: string[];
  responseType: string;
}

export async function getOidcConfig(providerId: string): Promise<OidcConfig | null> {
  return ovhGet<OidcConfig>(`/me/identity/provider/${providerId}/oidc`).catch(() => null);
}

export async function updateOidcConfig(providerId: string, data: Partial<OidcConfig>): Promise<OidcConfig | null> {
  return ovhPut<OidcConfig>(`/me/identity/provider/${providerId}/oidc`, data).catch(() => null);
}
