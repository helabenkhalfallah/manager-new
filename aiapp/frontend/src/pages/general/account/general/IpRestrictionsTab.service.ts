// GENERAL / ACCOUNT / SECURITY / ACCESS / IP RESTRICTIONS - Service
import { ovhGet, ovhPost, ovhDelete } from "@/services/api";

export interface IpRestriction {
  id: string;
  ip: string;
  rule: "accept" | "deny";
  warning: boolean;
}

export async function getIpRestrictions(): Promise<IpRestriction[]> {
  return ovhGet<IpRestriction[]>("/me/accessRestriction/ip").catch(() => []);
}

export async function addIpRestriction(ip: string, rule: "accept" | "deny"): Promise<void> {
  await ovhPost("/me/accessRestriction/ip", { ip, rule, warning: true });
}

export async function deleteIpRestriction(id: string): Promise<void> {
  await ovhDelete("/me/accessRestriction/ip/" + id);
}
