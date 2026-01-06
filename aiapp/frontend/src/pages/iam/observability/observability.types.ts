// IAM / OBSERVABILITY - Types partagés

// Audit types
export interface AuditLog {
  id: string;
  timestamp: string;
  action: string;
  actor: string;
  resource: string;
  status: "success" | "failure";
  details?: string;
}

export interface AccessLog {
  id: string;
  timestamp: string;
  user: string;
  ip: string;
  method: string;
  path: string;
  status: number;
}

export interface SecurityEvent {
  id: string;
  timestamp: string;
  type: "login" | "logout" | "password_change" | "2fa_enabled" | "suspicious";
  user: string;
  ip: string;
  success: boolean;
}

export interface SystemLog {
  id: string;
  timestamp: string;
  level: "info" | "warning" | "error";
  service: string;
  message: string;
}

// Logs Data Platform types (dbaas-log)
export interface LogsService {
  serviceName: string;
  displayName: string;
  state: "RUNNING" | "STOPPED" | "PENDING";
  plan: string;
  createdAt: string;
}

export interface LogStream {
  streamId: string;
  title: string;
  description: string;
  retentionDays: number;
  indexingEnabled: boolean;
}

export interface LogDashboard {
  dashboardId: string;
  title: string;
  description: string;
  createdAt: string;
}

export interface LogAlert {
  alertId: string;
  title: string;
  condition: string;
  threshold: number;
  enabled: boolean;
}

// Metrics types (TSDB)
export interface MetricsService {
  serviceName: string;
  displayName: string;
  state: "RUNNING" | "STOPPED" | "PENDING";
  plan: string;
  region: string;
}

export interface MetricsDashboard {
  dashboardId: string;
  title: string;
  description: string;
  panels: number;
}

export interface MetricsAlert {
  alertId: string;
  name: string;
  query: string;
  threshold: number;
  enabled: boolean;
}
