// ============================================================
// BARE-METAL / GENERAL - Dashboard HUB
// Full width layout with tiles, recent services, and alerts
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { getDashboardData } from "./GeneralDashboard.service";
import type { DashboardData, RecentService, Alert } from "./GeneralDashboard.service";
import "./GeneralDashboard.css";

// Icons as simple SVG components
const ServerIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="3" width="20" height="6" rx="1" />
    <rect x="2" y="13" width="20" height="6" rx="1" />
    <circle cx="6" cy="6" r="1" fill="currentColor" />
    <circle cx="6" cy="16" r="1" fill="currentColor" />
  </svg>
);

const VpsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <path d="M9 9h6M9 12h6M9 15h4" />
  </svg>
);

const StorageIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <ellipse cx="12" cy="6" rx="8" ry="3" />
    <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
    <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
  </svg>
);

const WarningIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
  </svg>
);

const InfoIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
  </svg>
);

// Skeleton loading component
function SkeletonLoader() {
  return (
    <div className="bm-hub">
      <div className="bm-hub-header">
        <div className="skeleton skeleton-title" />
      </div>
      <div className="bm-hub-tiles">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bm-hub-tile bm-hub-tile-skeleton">
            <div className="skeleton skeleton-icon" />
            <div className="skeleton skeleton-text" />
            <div className="skeleton skeleton-text-sm" />
          </div>
        ))}
      </div>
      <div className="bm-hub-section">
        <div className="skeleton skeleton-title-sm" />
        <div className="bm-hub-table-skeleton">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="skeleton skeleton-row" />
          ))}
        </div>
      </div>
    </div>
  );
}

// Onboarding state for new users
function OnboardingState() {
  const { t } = useTranslation("bare-metal/general");
  const navigate = useNavigate();

  return (
    <div className="bm-hub">
      <div className="bm-hub-welcome">
        <span className="bm-hub-welcome-icon">&#128075;</span>
        <div className="bm-hub-welcome-content">
          <h2>{t("onboarding.title", "Welcome to Bare Metal Cloud!")}</h2>
          <p>{t("onboarding.description", "Get started by ordering your first dedicated server, VPS, or storage service.")}</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate("/order")}>
          {t("onboarding.cta", "Get Started")} &rarr;
        </button>
      </div>

      <div className="bm-hub-header">
        <h1>{t("title", "Bare Metal Cloud")}</h1>
      </div>

      <div className="bm-hub-tiles">
        <div className="bm-hub-tile">
          <div className="bm-hub-tile-icon"><ServerIcon /></div>
          <h3>{t("tiles.dedicated.title", "Dedicated Servers")}</h3>
          <p className="bm-hub-tile-desc">{t("tiles.dedicated.description", "High-performance bare metal infrastructure")}</p>
          <span className="bm-hub-tile-count">0 {t("services", "services")}</span>
          <button className="bm-hub-tile-link bm-hub-tile-link-order" onClick={() => navigate("/order/dedicated")}>
            {t("actions.order", "Order")} &rarr;
          </button>
        </div>
        <div className="bm-hub-tile">
          <div className="bm-hub-tile-icon"><VpsIcon /></div>
          <h3>{t("tiles.vps.title", "Virtual Private Servers")}</h3>
          <p className="bm-hub-tile-desc">{t("tiles.vps.description", "Scalable and performant VPS")}</p>
          <span className="bm-hub-tile-count">0 {t("services", "services")}</span>
          <button className="bm-hub-tile-link bm-hub-tile-link-order" onClick={() => navigate("/order/vps")}>
            {t("actions.order", "Order")} &rarr;
          </button>
        </div>
        <div className="bm-hub-tile">
          <div className="bm-hub-tile-icon"><StorageIcon /></div>
          <h3>{t("tiles.storage.title", "Storage")}</h3>
          <p className="bm-hub-tile-desc">{t("tiles.storage.description", "NAS-HA, NetApp, Ceph")}</p>
          <span className="bm-hub-tile-count">0 {t("services", "services")}</span>
          <button className="bm-hub-tile-link bm-hub-tile-link-order" onClick={() => navigate("/order/storage")}>
            {t("actions.order", "Order")} &rarr;
          </button>
        </div>
        <div className="bm-hub-tile bm-hub-tile-overview">
          <span className="bm-hub-tile-label">{t("tiles.overview.label", "OVERVIEW")}</span>
          <div className="bm-hub-kpis">
            <div className="bm-hub-kpi">
              <span className="bm-hub-kpi-value">0</span>
              <span className="bm-hub-kpi-label">{t("tiles.overview.total", "Total services")}</span>
            </div>
            <div className="bm-hub-kpi">
              <span className="bm-hub-kpi-value bm-hub-kpi-success">0</span>
              <span className="bm-hub-kpi-label">{t("tiles.overview.active", "Active")}</span>
            </div>
          </div>
          <div className="bm-hub-kpis-secondary">
            <div className="bm-hub-kpi">
              <span className="bm-hub-kpi-value bm-hub-kpi-warning">0</span>
              <span className="bm-hub-kpi-label">{t("tiles.overview.alerts", "Alerts")}</span>
            </div>
            <div className="bm-hub-kpi">
              <span className="bm-hub-kpi-value bm-hub-kpi-muted">&mdash;</span>
              <span className="bm-hub-kpi-label">{t("tiles.overview.regions", "Regions")}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bm-hub-empty-state">
        <div className="bm-hub-empty-card">
          <h3>{t("empty.title", "No services yet")}</h3>
          <p>{t("empty.description", "Start building your infrastructure with OVHcloud Bare Metal Cloud solutions.")}</p>
          <button className="btn btn-outline" onClick={() => navigate("/order")}>
            {t("empty.cta", "Explore Products")} &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}

// Error state
function ErrorState({ onRetry }: { onRetry: () => void }) {
  const { t } = useTranslation("bare-metal/general");
  const { t: tCommon } = useTranslation("common");

  return (
    <div className="bm-hub">
      <div className="bm-hub-error">
        <WarningIcon />
        <p>{t("error.message", "Unable to load dashboard data")}</p>
        <button className="btn btn-primary" onClick={onRetry}>
          {tCommon("actions.retry", "Retry")}
        </button>
      </div>
    </div>
  );
}

// Type badge colors
const TYPE_COLORS: Record<string, { bg: string; text: string }> = {
  Dedicated: { bg: "#DBEAFE", text: "#1E40AF" },
  VPS: { bg: "#E0E7FF", text: "#4338CA" },
  "NAS-HA": { bg: "#FEF3C7", text: "#92400E" },
  NetApp: { bg: "#DCFCE7", text: "#166534" },
  Ceph: { bg: "#FCE7F3", text: "#9D174D" },
};

// Status badge colors
const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  active: { bg: "#DEF7EC", text: "#03543F" },
  inactive: { bg: "#F3F4F6", text: "#6B7280" },
  error: { bg: "#FEE2E2", text: "#DC2626" },
};

// Alert severity colors
const SEVERITY_COLORS: Record<string, string> = {
  warning: "#F59E0B",
  error: "#DC2626",
  info: "#0050D7",
};

// Recent Services Table
function RecentServicesTable({ services }: { services: RecentService[] }) {
  const { t } = useTranslation("bare-metal/general");
  const navigate = useNavigate();

  if (services.length === 0) return null;

  return (
    <div className="bm-hub-section">
      <div className="bm-hub-section-header">
        <h2>{t("recentServices.title", "Recent Services")}</h2>
        <button className="bm-hub-link" onClick={() => navigate("/bare-metal/dedicated")}>
          {t("recentServices.viewAll", "View all")} &rarr;
        </button>
      </div>
      <div className="bm-hub-table">
        <div className="bm-hub-table-header">
          <span className="bm-hub-table-col bm-hub-table-col-type">{t("table.type", "TYPE")}</span>
          <span className="bm-hub-table-col bm-hub-table-col-name">{t("table.name", "NAME")}</span>
          <span className="bm-hub-table-col bm-hub-table-col-status">{t("table.status", "STATUS")}</span>
          <span className="bm-hub-table-col bm-hub-table-col-region">{t("table.region", "REGION")}</span>
          <span className="bm-hub-table-col bm-hub-table-col-activity">{t("table.lastActivity", "LAST ACTIVITY")}</span>
        </div>
        {services.map((service, idx) => {
          const typeColor = TYPE_COLORS[service.type] || TYPE_COLORS.Dedicated;
          const statusColor = STATUS_COLORS[service.status] || STATUS_COLORS.active;
          return (
            <div
              key={idx}
              className="bm-hub-table-row"
              onClick={() => navigate(service.route)}
            >
              <span className="bm-hub-table-col bm-hub-table-col-type">
                <span
                  className="bm-hub-badge"
                  style={{ backgroundColor: typeColor.bg, color: typeColor.text }}
                >
                  {service.type}
                </span>
              </span>
              <span className="bm-hub-table-col bm-hub-table-col-name bm-hub-table-link">
                {service.name}
              </span>
              <span className="bm-hub-table-col bm-hub-table-col-status">
                <span
                  className="bm-hub-badge bm-hub-badge-pill"
                  style={{ backgroundColor: statusColor.bg, color: statusColor.text }}
                >
                  {service.status === "active" ? t("status.active", "Active") :
                   service.status === "inactive" ? t("status.inactive", "Inactive") :
                   t("status.error", "Error")}
                </span>
              </span>
              <span className="bm-hub-table-col bm-hub-table-col-region">{service.region}</span>
              <span className="bm-hub-table-col bm-hub-table-col-activity">{service.lastActivity}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Alerts Section
function AlertsSection({ alerts }: { alerts: Alert[] }) {
  const { t } = useTranslation("bare-metal/general");
  const navigate = useNavigate();

  if (alerts.length === 0) return null;

  return (
    <div className="bm-hub-section">
      <div className="bm-hub-section-header">
        <h2>
          {t("alerts.title", "Alerts")}
          <span className="bm-hub-alert-count">({alerts.length})</span>
        </h2>
      </div>
      <div className="bm-hub-alerts">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className="bm-hub-alert"
            style={{ borderLeftColor: SEVERITY_COLORS[alert.severity] }}
            onClick={() => alert.serviceRoute && navigate(alert.serviceRoute)}
          >
            <span
              className="bm-hub-alert-icon"
              style={{ color: SEVERITY_COLORS[alert.severity] }}
            >
              {alert.severity === "info" ? <InfoIcon /> : <WarningIcon />}
            </span>
            <div className="bm-hub-alert-content">
              <p className="bm-hub-alert-title">{alert.title}</p>
              <p className="bm-hub-alert-time">{alert.timestamp}</p>
            </div>
            <button className="bm-hub-link">
              {t("alerts.view", "View")} &rarr;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Main Dashboard Component
export function GeneralDashboard() {
  const { t } = useTranslation("bare-metal/general");
  const navigate = useNavigate();

  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getDashboardData();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error loading data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Loading state
  if (loading) {
    return <SkeletonLoader />;
  }

  // Error state
  if (error) {
    return <ErrorState onRetry={loadData} />;
  }

  // Empty state (onboarding)
  if (data && data.totalServices === 0) {
    return <OnboardingState />;
  }

  // Normal state with data
  if (!data) return null;

  const dedicatedCount = data.counts.find(c => c.type === "dedicated")?.count || 0;
  const vpsCount = data.counts.find(c => c.type === "vps")?.count || 0;
  const nashaCount = data.counts.find(c => c.type === "nasha")?.count || 0;
  const netappCount = data.counts.find(c => c.type === "netapp")?.count || 0;
  const cephCount = data.counts.find(c => c.type === "ceph")?.count || 0;
  const storageCount = nashaCount + netappCount + cephCount;

  return (
    <div className="bm-hub">
      <div className="bm-hub-header">
        <h1>{t("title", "Bare Metal Cloud")}</h1>
      </div>

      {/* Product Tiles */}
      <div className="bm-hub-tiles">
        {/* Dedicated Servers */}
        <div className="bm-hub-tile" onClick={() => navigate("/bare-metal/dedicated")}>
          <div className="bm-hub-tile-icon"><ServerIcon /></div>
          <h3>{t("tiles.dedicated.title", "Dedicated Servers")}</h3>
          <p className="bm-hub-tile-desc">{t("tiles.dedicated.description", "High-performance bare metal infrastructure")}</p>
          <span className="bm-hub-tile-count">{dedicatedCount} {t("services", "services")}</span>
          <span className="bm-hub-tile-link">{t("actions.access", "Access")} &rarr;</span>
        </div>

        {/* VPS */}
        <div className="bm-hub-tile" onClick={() => navigate("/bare-metal/vps")}>
          <div className="bm-hub-tile-icon"><VpsIcon /></div>
          <h3>{t("tiles.vps.title", "Virtual Private Servers")}</h3>
          <p className="bm-hub-tile-desc">{t("tiles.vps.description", "Scalable and performant VPS")}</p>
          <span className="bm-hub-tile-count">{vpsCount} {t("services", "services")}</span>
          <span className="bm-hub-tile-link">{t("actions.access", "Access")} &rarr;</span>
        </div>

        {/* Storage */}
        <div className="bm-hub-tile" onClick={() => navigate("/bare-metal/nasha")}>
          <div className="bm-hub-tile-icon"><StorageIcon /></div>
          <h3>{t("tiles.storage.title", "Storage")}</h3>
          <p className="bm-hub-tile-desc">{t("tiles.storage.description", "NAS-HA, NetApp, Ceph")}</p>
          <span className="bm-hub-tile-count">{storageCount} {t("services", "services")}</span>
          <span className="bm-hub-tile-details">
            &#8226; {nashaCount} NAS-HA &#8226; {netappCount} NetApp &#8226; {cephCount} Ceph
          </span>
          <span className="bm-hub-tile-link">{t("actions.access", "Access")} &rarr;</span>
        </div>

        {/* Overview KPIs */}
        <div className="bm-hub-tile bm-hub-tile-overview">
          <span className="bm-hub-tile-label">{t("tiles.overview.label", "OVERVIEW")}</span>
          <div className="bm-hub-kpis">
            <div className="bm-hub-kpi">
              <span className="bm-hub-kpi-value">{data.totalServices}</span>
              <span className="bm-hub-kpi-label">{t("tiles.overview.total", "Total services")}</span>
            </div>
            <div className="bm-hub-kpi">
              <span className="bm-hub-kpi-value bm-hub-kpi-success">{data.activeServices}</span>
              <span className="bm-hub-kpi-label">{t("tiles.overview.active", "Active")}</span>
            </div>
          </div>
          <div className="bm-hub-kpis-divider" />
          <div className="bm-hub-kpis-secondary">
            <div className="bm-hub-kpi">
              <span className="bm-hub-kpi-value bm-hub-kpi-warning">{data.alertCount}</span>
              <span className="bm-hub-kpi-label">{t("tiles.overview.alerts", "Alerts")}</span>
            </div>
            <div className="bm-hub-kpi">
              <span className="bm-hub-kpi-value bm-hub-kpi-muted">{data.regionCount}</span>
              <span className="bm-hub-kpi-label">{t("tiles.overview.regions", "Regions")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Services Table */}
      <RecentServicesTable services={data.recentServices} />

      {/* Alerts Section */}
      <AlertsSection alerts={data.alerts} />
    </div>
  );
}

export default GeneralDashboard;
