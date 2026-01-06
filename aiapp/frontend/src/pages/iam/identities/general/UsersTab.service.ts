// IAM / IDENTITIES / GENERAL - UsersTab Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface IamUser {
  login: string;
  email: string;
  status: "active" | "disabled";
  groupCount: number;
  creationDate: string;
  lastLogin?: string;
}

export async function getUsers(): Promise<IamUser[]> {
  const logins = await ovhGet<string[]>("/iam/user").catch(() => []);
  const users: IamUser[] = [];
  for (const login of logins.slice(0, 100)) {
    const user = await ovhGet<IamUser>(`/iam/user/${login}`).catch(() => null);
    if (user) users.push(user);
  }
  return users;
}

export async function createUser(data: { login: string; email: string }): Promise<IamUser | null> {
  return ovhPost<IamUser>("/iam/user", data).catch(() => null);
}

export async function deleteUser(login: string): Promise<boolean> {
  return ovhDelete(`/iam/user/${login}`).then(() => true).catch(() => false);
}
