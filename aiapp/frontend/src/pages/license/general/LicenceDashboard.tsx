// ============================================================
// LICENCE / GENERAL - Dashboard Hub Licences
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getLicenceSummary, LicenceSummary } from "./LicenceDashboard.service";
import "./LicenceDashboard.css";

export function LicenceDashboard() {
  const { t } = useTranslation("licence/general");
  const [summary, setSummary] = useState<LicenceSummary | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLicenceSummary()
      .then(setSummary)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="licence-dashboard">
        <div className="dashboard-loading">{t("loading", "Chargement...")}</div>
      </div>
    );
  }

  return (
    <div className="licence-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>{t("title", "Licenses")}</h1>
          <p className="dashboard-subtitle">
            {t("subtitle", "Manage all your OVHcloud software licenses")}
          </p>
        </div>
        <button className="btn btn-primary">{t("actions.order", "+ Order")}</button>
      </header>

      {/* KPI Cards Row */}
      <div className="kpi-row">
        <div className="kpi-card">
          <div className="kpi-icon kpi-icon-default">📦</div>
          <div className="kpi-content">
            <span className="kpi-label">{t("kpi.total", "TOTAL LICENSES")}</span>
            <span className="kpi-value">{summary?.totalCount ?? 0}</span>
            <span className="kpi-detail">{t("kpi.total_detail", "across all types")}</span>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon kpi-icon-success">✓</div>
          <div className="kpi-content">
            <span className="kpi-label">{t("kpi.active", "ACTIVE")}</span>
            <span className="kpi-value kpi-value-success">{summary?.activeCount ?? 0}</span>
            <span className="kpi-detail">{t("kpi.active_detail", "licenses in use")}</span>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon kpi-icon-warning">⚠</div>
          <div className="kpi-content">
            <span className="kpi-label">{t("kpi.expiring", "EXPIRING SOON")}</span>
            <span className="kpi-value kpi-value-warning">{summary?.expiringCount ?? 0}</span>
            <span className="kpi-detail">{t("kpi.expiring_detail", "in next 30 days")}</span>
          </div>
        </div>
        <div className="kpi-card">
          <div className="kpi-icon kpi-icon-primary">€</div>
          <div className="kpi-content">
            <span className="kpi-label">{t("kpi.cost", "MONTHLY COST")}</span>
            <span className="kpi-value kpi-value-primary">€{summary?.monthlyCost ?? 0}</span>
            <span className="kpi-detail">{t("kpi.cost_detail", "excl. VAT")}</span>
          </div>
        </div>
      </div>

      {/* License Types Section */}
      <section className="types-section">
        <h2 className="section-title">{t("types.title", "License Types")}</h2>
        <div className="dashboard-grid">
        {/* cPanel */}
        <div className="dashboard-card">
          <div className="card-icon">🎛️</div>
          <div className="card-content">
            <h3>{t("cards.cpanel.title", "cPanel")}</h3>
            <div className="card-count">{summary?.cpanelCount ?? 0}</div>
            <p>{t("cards.cpanel.description", "Panneau de contrôle web")}</p>
          </div>
        </div>

        {/* Plesk */}
        <div className="dashboard-card">
          <div className="card-icon">🖥️</div>
          <div className="card-content">
            <h3>{t("cards.plesk.title", "Plesk")}</h3>
            <div className="card-count">{summary?.pleskCount ?? 0}</div>
            <p>{t("cards.plesk.description", "Administration serveur web")}</p>
          </div>
        </div>

        {/* Windows */}
        <div className="dashboard-card">
          <div className="card-icon">🪟</div>
          <div className="card-content">
            <h3>{t("cards.windows.title", "Windows")}</h3>
            <div className="card-count">{summary?.windowsCount ?? 0}</div>
            <p>{t("cards.windows.description", "Licences Windows Server")}</p>
          </div>
        </div>

        {/* SQL Server */}
        <div className="dashboard-card">
          <div className="card-icon">🗄️</div>
          <div className="card-content">
            <h3>{t("cards.sqlserver.title", "SQL Server")}</h3>
            <div className="card-count">{summary?.sqlserverCount ?? 0}</div>
            <p>{t("cards.sqlserver.description", "Microsoft SQL Server")}</p>
          </div>
        </div>

        {/* DirectAdmin */}
        <div className="dashboard-card">
          <div className="card-icon">⚙️</div>
          <div className="card-content">
            <h3>{t("cards.directadmin.title", "DirectAdmin")}</h3>
            <div className="card-count">{summary?.directadminCount ?? 0}</div>
            <p>{t("cards.directadmin.description", "Panneau de contrôle")}</p>
          </div>
        </div>

        {/* CloudLinux */}
        <div className="dashboard-card">
          <div className="card-icon">🐧</div>
          <div className="card-content">
            <h3>{t("cards.cloudlinux.title", "CloudLinux")}</h3>
            <div className="card-count">{summary?.cloudlinuxCount ?? 0}</div>
            <p>{t("cards.cloudlinux.description", "OS optimisé hébergement")}</p>
          </div>
        </div>

        {/* Virtuozzo */}
        <div className="dashboard-card">
          <div className="card-icon">📦</div>
          <div className="card-content">
            <h3>{t("cards.virtuozzo.title", "Virtuozzo")}</h3>
            <div className="card-count">{summary?.virtuozzoCount ?? 0}</div>
            <p>{t("cards.virtuozzo.description", "Virtualisation conteneurs")}</p>
          </div>
        </div>

        {/* Office 365 */}
        <div className="dashboard-card">
          <div className="card-icon">📊</div>
          <div className="card-content">
            <h3>{t("cards.office.title", "Microsoft 365")}</h3>
            <div className="card-count">{summary?.officeCount ?? 0}</div>
            <p>{t("cards.office.description", "Suite bureautique cloud")}</p>
          </div>
        </div>
        </div>
      </section>

      <section className="dashboard-quicklinks">
        <h2>{t("quicklinks.title", "Commander une licence")}</h2>
        <div className="quicklinks-grid">
          <a href="/licence/cpanel" className="quicklink">
            {t("quicklinks.cpanel", "cPanel")}
          </a>
          <a href="/licence/plesk" className="quicklink">
            {t("quicklinks.plesk", "Plesk")}
          </a>
          <a href="/licence/windows" className="quicklink">
            {t("quicklinks.windows", "Windows")}
          </a>
          <a href="/licence/office" className="quicklink">
            {t("quicklinks.office", "Microsoft 365")}
          </a>
        </div>
      </section>
    </div>
  );
}

export default LicenceDashboard;
