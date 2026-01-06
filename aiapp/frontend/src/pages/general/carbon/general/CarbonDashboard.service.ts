// ============================================================
// GENERAL / CARBON / DASHBOARD - Service
// ============================================================

import { ovhGet } from "@/services/api";
import { CarbonFootprint, CarbonHistory, CarbonEquivalent } from "../../carbon.types";

export async function getCarbonFootprint(): Promise<CarbonFootprint> {
  const currentPeriod = new Date().toISOString().slice(0, 7); // YYYY-MM
  const data = await ovhGet<{
    totalKgCO2?: number;
    period?: string;
    breakdown?: { serviceType: string; kgCO2: number }[];
  }>(`/me/carbonFootprint?period=${currentPeriod}`).catch(() => ({}));

  const breakdown = data.breakdown || [];
  const total = data.totalKgCO2 || 0;

  return {
    totalKgCO2: total,
    period: data.period || new Date().getFullYear().toString(),
    breakdown: breakdown.map((b) => ({
      ...b,
      percentage: total > 0 ? (b.kgCO2 / total) * 100 : 0,
    })),
  };
}

export async function getCarbonHistory(): Promise<CarbonHistory[]> {
  // Fetch last 12 months
  const months: CarbonHistory[] = [];
  const now = new Date();
  for (let i = 0; i < 12; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const period = d.toISOString().slice(0, 7);
    const data = await ovhGet<{ totalKgCO2?: number }>(`/me/carbonFootprint?period=${period}`).catch(() => null);
    if (data?.totalKgCO2) {
      months.push({ period, totalKgCO2: data.totalKgCO2 });
    }
  }
  return months;
}

export function calculateEquivalents(kgCO2: number): CarbonEquivalent[] {
  return [
    { type: "car", value: Math.round(kgCO2 / 0.21), unit: "km" },
    { type: "flight", value: Math.round(kgCO2 / 255), unit: "Paris-Londres" },
    { type: "tree", value: Math.round(kgCO2 / 25), unit: "arbres/an" },
  ];
}
