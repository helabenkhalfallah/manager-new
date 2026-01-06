// ============================================================
// GENERAL / CARBON - Types
// ============================================================

export interface CarbonFootprint {
  totalKgCO2: number;
  period: string;
  breakdown: CarbonBreakdown[];
}

export interface CarbonBreakdown {
  serviceType: string;
  kgCO2: number;
  percentage: number;
}

export interface CarbonEquivalent {
  type: "car" | "flight" | "tree";
  value: number;
  unit: string;
}

export interface CarbonHistory {
  month: string;
  kgCO2: number;
}
