// ============================================================
// IAM / GENERAL - Dashboard Service
// ============================================================

import { ovhGet } from "@/services/api";

export interface IamDashboardData {
  // KPI counts
  usersCount: number;
  groupsCount: number;
  policiesCount: number;
  apiKeysCount: number;
  // Recent logins
  recentLogins: LoginEntry[];
  // Security alerts
  securityAlerts: SecurityAlert[];
}

export interface LoginEntry {
  id: string;
  email: string;
  timestamp: string;
  status: "success" | "failed";
}

export interface SecurityAlert {
  id: string;
  level: "warning" | "info" | "error";
  title: string;
  message: string;
}

export async function getIamDashboardData(): Promise<IamDashboardData> {
  const [users, groups, policies, credentials] = await Promise.allSettled([
    ovhGet<{ id: string }[]>("/me/identity/user"),
    ovhGet<{ id: string }[]>("/me/identity/group"),
    ovhGet<{ id: string }[]>("/iam/policy"),
    ovhGet<{ credentialId: number }[]>("/me/api/credential"),
  ]);

  const usersCount = users.status === "fulfilled" ? users.value.length : 0;
  const groupsCount = groups.status === "fulfilled" ? groups.value.length : 0;
  const policiesCount = policies.status === "fulfilled" ? policies.value.length : 0;
  const apiKeysCount = credentials.status === "fulfilled" ? credentials.value.length : 0;

  // Simulated recent logins (would come from audit logs API)
  const recentLogins: LoginEntry[] = [
    { id: "1", email: "admin@company.com", timestamp: "2026-01-04 10:30", status: "success" },
    { id: "2", email: "john.doe@company.com", timestamp: "2026-01-04 09:45", status: "success" },
    { id: "3", email: "unknown@external.com", timestamp: "2026-01-03 23:15", status: "failed" },
  ];

  // Simulated security alerts
  const securityAlerts: SecurityAlert[] = [];
  if (usersCount > 0) {
    securityAlerts.push({
      id: "mfa",
      level: "warning",
      title: "MFA not enabled",
      message: "Some users have not enabled two-factor authentication",
    });
  }
  if (apiKeysCount > 2) {
    securityAlerts.push({
      id: "keys",
      level: "info",
      title: "Key rotation recommended",
      message: "Some API keys have not been renewed in over 90 days",
    });
  }

  return {
    usersCount,
    groupsCount,
    policiesCount,
    apiKeysCount,
    recentLogins,
    securityAlerts,
  };
}
