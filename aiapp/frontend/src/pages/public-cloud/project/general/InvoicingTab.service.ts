// PUBLIC-CLOUD / PROJET / FACTURATION - Service
import { ovhGet } from "@/services/api";

export interface BillingUsage {
  period: { from: string; to: string };
  totalPrice: number;
  details: BillingDetail[];
}

export interface BillingDetail {
  type: string;
  region: string;
  quantity: number;
  unit: string;
  price: number;
}

export interface BillingForecast {
  estimatedTotal: number;
  byCategory: { category: string; amount: number }[];
}

export async function getCurrentUsage(projectId: string): Promise<BillingUsage | null> {
  return ovhGet<BillingUsage>(`/cloud/project/${projectId}/usage/current`).catch(() => null);
}

export async function getUsageHistory(projectId: string): Promise<BillingUsage[]> {
  return ovhGet<BillingUsage[]>(`/cloud/project/${projectId}/usage/history`).catch(() => []);
}

export async function getBillingForecast(projectId: string): Promise<BillingForecast | null> {
  return ovhGet<BillingForecast>(`/cloud/project/${projectId}/usage/forecast`).catch(() => null);
}
