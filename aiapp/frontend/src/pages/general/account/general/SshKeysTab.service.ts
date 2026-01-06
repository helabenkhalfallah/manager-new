// GENERAL / ACCOUNT / SECURITY / ACCESS / SSH KEYS - Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface SshKey {
  keyName: string;
  key: string;
  default: boolean;
}

export async function getSshKeys(): Promise<SshKey[]> {
  const keyNames = await ovhGet<string[]>("/me/sshKey").catch(() => []);
  const keys = await Promise.all(keyNames.map((name) => ovhGet<SshKey>("/me/sshKey/" + name)));
  return keys;
}

export async function addSshKey(keyName: string, key: string): Promise<void> {
  await ovhPost("/me/sshKey", { keyName, key });
}

export async function deleteSshKey(keyName: string): Promise<void> {
  await ovhDelete("/me/sshKey/" + keyName);
}
