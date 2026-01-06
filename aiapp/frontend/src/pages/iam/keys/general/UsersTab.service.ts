// IAM / KEYS / HSM - UsersTab Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface HsmUser {
  id: string;
  name: string;
  email: string;
  role: "admin" | "operator" | "user";
  partitionCount: number;
  lastLogin: string | null;
  createdAt: string;
}

export async function getHsmUsers(hsmName: string): Promise<HsmUser[]> {
  const ids = await ovhGet<string[]>(`/dedicated/nasha/${hsmName}/user`).catch(() => []);
  const users: HsmUser[] = [];
  for (const id of ids.slice(0, 50)) {
    const user = await ovhGet<HsmUser>(`/dedicated/nasha/${hsmName}/user/${id}`).catch(() => null);
    if (user) users.push(user);
  }
  return users;
}

export async function createHsmUser(hsmName: string, data: { name: string; email: string; role: string }): Promise<HsmUser | null> {
  return ovhPost<HsmUser>(`/dedicated/nasha/${hsmName}/user`, data).catch(() => null);
}

export async function deleteHsmUser(hsmName: string, userId: string): Promise<boolean> {
  return ovhDelete(`/dedicated/nasha/${hsmName}/user/${userId}`).then(() => true).catch(() => false);
}
