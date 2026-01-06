// IAM / SETTINGS / SSO - UsersTab Service
import { ovhGet, ovhDelete } from "@/services/api";

export interface SsoUser {
  externalId: string;
  localUser?: string;
  lastLogin?: string;
  createdAt: string;
}

export async function getSsoUsers(providerId: string): Promise<SsoUser[]> {
  return ovhGet<SsoUser[]>(`/me/identity/provider/${providerId}/user`).catch(() => []);
}

export async function unlinkSsoUser(providerId: string, externalId: string): Promise<boolean> {
  return ovhDelete(`/me/identity/provider/${providerId}/user/${externalId}`).then(() => true).catch(() => false);
}
