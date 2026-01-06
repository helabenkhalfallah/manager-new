// IAM / SETTINGS / SERVICE-ACCOUNTS - ActivityTab Service
import { ovhGet } from "@/services/api";

export interface SAActivity {
  timestamp: string;
  action: string;
  resource: string;
  status: "success" | "failed";
}

export async function getServiceAccountActivity(accountId: string, limit = 100): Promise<SAActivity[]> {
  return ovhGet<SAActivity[]>(`/iam/serviceAccount/${accountId}/activity`, { limit }).catch(() => []);
}
