// ============================================================
// IAM / GENERAL - Dashboard Hub
// Aligned with target SVG: target_.iam.dashboard.svg
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  getIamDashboardData,
  IamDashboardData,
  LoginEntry,
  SecurityAlert,
} from "./IamDashboard.service";
import "./IamDashboard.css";

export function IamDashboard() {
  const { t } = useTranslation("iam/general");
  const { t: tCommon } = useTranslation("common");

  const [data, setData] = useState<IamDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getIamDashboardData();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="iam-dashboard">
        <div className="dashboard-loading">{tCommon("loading", "Loading...")}</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="iam-dashboard">
        <div className="dashboard-error">
          <p>{error}</p>
          <button className="btn btn-primary" onClick={loadData}>
            {tCommon("actions.retry", "Retry")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="iam-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <h1>{t("dashboard.title", "IAM Overview")}</h1>
      </header>

      {/* KPI Cards Row */}
      <div className="kpi-row">
        <KpiCard
          label={t("kpi.users", "Users")}
          value={data?.usersCount ?? 0}
          detail={t("kpi.users_detail", "+2 this month")}
          icon="👤"
        />
        <KpiCard
          label={t("kpi.groups", "Groups")}
          value={data?.groupsCount ?? 0}
          detail={t("kpi.groups_detail", "Admin, Dev, Support")}
          icon="👥"
        />
        <KpiCard
          label={t("kpi.policies", "Policies")}
          value={data?.policiesCount ?? 0}
          detail={t("kpi.policies_detail", "OVH + custom")}
          icon="📋"
        />
        <KpiCard
          label={t("kpi.api_keys", "API Keys")}
          value={data?.apiKeysCount ?? 0}
          detail={t("kpi.api_keys_detail", "active today")}
          icon="🔑"
        />
      </div>

      {/* Widgets Row */}
      <div className="widgets-row">
        {/* Recent Logins Widget */}
        <div className="widget widget-logins">
          <h2 className="widget-title">{t("logins.title", "Recent Logins")}</h2>
          <div className="widget-content">
            {data?.recentLogins && data.recentLogins.length > 0 ? (
              data.recentLogins.map((login) => (
                <LoginRow key={login.id} login={login} />
              ))
            ) : (
              <p className="widget-empty">{t("logins.empty", "No recent logins")}</p>
            )}
          </div>
        </div>

        {/* Security Alerts Widget */}
        <div className="widget widget-alerts">
          <h2 className="widget-title">{t("alerts.title", "Security Alerts")}</h2>
          <div className="widget-content">
            {data?.securityAlerts && data.securityAlerts.length > 0 ? (
              data.securityAlerts.map((alert) => (
                <AlertRow key={alert.id} alert={alert} />
              ))
            ) : (
              <p className="widget-empty widget-success">
                {t("alerts.empty", "No security alerts")}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// SUB-COMPONENTS
// ============================================================

interface KpiCardProps {
  label: string;
  value: number;
  detail: string;
  icon: string;
}

function KpiCard({ label, value, detail, icon }: KpiCardProps) {
  return (
    <div className="kpi-card">
      <div className="kpi-icon">{icon}</div>
      <div className="kpi-content">
        <span className="kpi-label">{label}</span>
        <span className="kpi-value">{value}</span>
        <span className="kpi-detail">{detail}</span>
      </div>
    </div>
  );
}

interface LoginRowProps {
  login: LoginEntry;
}

function LoginRow({ login }: LoginRowProps) {
  return (
    <div className="login-row">
      <span className="login-email">{login.email}</span>
      <span className="login-time">{login.timestamp}</span>
      <span className={`login-status login-status-${login.status}`}>
        {login.status === "success" ? "Success" : "Failed"}
      </span>
    </div>
  );
}

interface AlertRowProps {
  alert: SecurityAlert;
}

function AlertRow({ alert }: AlertRowProps) {
  const icons: Record<string, string> = {
    warning: "⚠",
    info: "ℹ",
    error: "✗",
  };

  return (
    <div className={`alert-row alert-row-${alert.level}`}>
      <span className="alert-icon">{icons[alert.level] || "•"}</span>
      <div className="alert-content">
        <span className="alert-title">{alert.title}</span>
        <span className="alert-message">{alert.message}</span>
      </div>
    </div>
  );
}

export default IamDashboard;
