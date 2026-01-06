// IAM / SETTINGS / SSO - GeneralTab Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface SsoProvider {
  id: string;
  name: string;
  type: "saml" | "oidc";
  issuer: string;
  enabled: boolean;
  createdAt: string;
}

export async function getSsoProviders(): Promise<SsoProvider[]> {
  return ovhGet<SsoProvider[]>("/me/identity/provider").catch(() => []);
}

export async function createSsoProvider(data: Partial<SsoProvider>): Promise<SsoProvider | null> {
  return ovhPost<SsoProvider>("/me/identity/provider", data).catch(() => null);
}

export async function deleteSsoProvider(id: string): Promise<boolean> {
  return ovhDelete(`/me/identity/provider/${id}`).then(() => true).catch(() => false);
}
