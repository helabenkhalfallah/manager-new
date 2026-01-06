// GENERAL / ACCOUNT / PROFILE / EXPERT - IamTab Service
import { ovhGet, ovhPut } from "@/services/api";

export interface IamSettings {
  identitiesEnabled: boolean;
  policiesEnabled: boolean;
  resourceGroupsEnabled: boolean;
  defaultPolicy: "allow" | "deny";
}

export interface IamIdentity {
  id: string;
  type: "user" | "group" | "serviceAccount";
  name: string;
  email?: string;
  status: "active" | "disabled";
  lastLogin?: string;
}

export async function getIamSettings(): Promise<IamSettings> {
  return ovhGet<IamSettings>("/me/iam/settings").catch(() => ({
    identitiesEnabled: true,
    policiesEnabled: true,
    resourceGroupsEnabled: false,
    defaultPolicy: "deny",
  }));
}

export async function updateIamSettings(settings: Partial<IamSettings>): Promise<IamSettings> {
  return ovhPut<IamSettings>("/me/iam/settings", settings);
}

export async function getIamIdentities(): Promise<IamIdentity[]> {
  return ovhGet<IamIdentity[]>("/me/iam/identity").catch(() => []);
}
