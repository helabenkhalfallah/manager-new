// ============================================================
// IAM / OBSERVABILITY - Audit, Logs, Metrics
// NAV3: audit, logs, metrics
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import AuditTab from "./general/AuditTab";
import AccessTab from "./general/AccessTab";
import SecurityTab from "./general/SecurityTab";
import SystemTab from "./general/SystemTab";
import LogsGeneralTab from "./general/LogsGeneralTab";
import LogsExploreTab from "./general/LogsExploreTab";
import LogsDashboardsTab from "./general/LogsDashboardsTab";
import LogsAlertsTab from "./general/LogsAlertsTab";
import MetricsGeneralTab from "./general/MetricsGeneralTab";
import MetricsExploreTab from "./general/MetricsExploreTab";
import MetricsDashboardsTab from "./general/MetricsDashboardsTab";
import MetricsAlertsTab from "./general/MetricsAlertsTab";
import "./styles.css";

type Nav3 = "audit" | "logs" | "metrics";

const nav3Tabs: Record<Nav3, { id: string; labelKey: string }[]> = {
  audit: [
    { id: "audit", labelKey: "tabs.audit" },
    { id: "access", labelKey: "tabs.access" },
    { id: "security", labelKey: "tabs.security" },
    { id: "system", labelKey: "tabs.system" },
  ],
  logs: [
    { id: "general", labelKey: "tabs.general" },
    { id: "explore", labelKey: "tabs.explore" },
    { id: "dashboards", labelKey: "tabs.dashboards" },
    { id: "alerts", labelKey: "tabs.alerts" },
  ],
  metrics: [
    { id: "general", labelKey: "tabs.general" },
    { id: "explore", labelKey: "tabs.explore" },
    { id: "dashboards", labelKey: "tabs.dashboards" },
    { id: "alerts", labelKey: "tabs.alerts" },
  ],
};

export default function ObservabilityPage() {
  const { t } = useTranslation("iam/observability");
  const [searchParams] = useSearchParams();
  const [activeNav3, setActiveNav3] = useState<Nav3>("audit");
  const [activeTab, setActiveTab] = useState("audit");
  const serviceId = searchParams.get("id") || "";

  const handleNav3Change = (nav3: Nav3) => {
    setActiveNav3(nav3);
    setActiveTab(nav3Tabs[nav3][0].id);
  };

  const renderContent = () => {
    if (activeNav3 === "audit") {
      switch (activeTab) {
        case "audit": return <AuditTab />;
        case "access": return <AccessTab />;
        case "security": return <SecurityTab />;
        case "system": return <SystemTab />;
      }
    }
    if (activeNav3 === "logs") {
      switch (activeTab) {
        case "general": return <LogsGeneralTab serviceId={serviceId} />;
        case "explore": return <LogsExploreTab serviceId={serviceId} />;
        case "dashboards": return <LogsDashboardsTab serviceId={serviceId} />;
        case "alerts": return <LogsAlertsTab serviceId={serviceId} />;
      }
    }
    if (activeNav3 === "metrics") {
      switch (activeTab) {
        case "general": return <MetricsGeneralTab serviceId={serviceId} />;
        case "explore": return <MetricsExploreTab serviceId={serviceId} />;
        case "dashboards": return <MetricsDashboardsTab serviceId={serviceId} />;
        case "alerts": return <MetricsAlertsTab serviceId={serviceId} />;
      }
    }
    return null;
  };

  return (
    <div className="observability-page split-layout">
      <aside className="left-panel">
        <div className="nav3-selector">
          <button className={activeNav3 === "audit" ? "active" : ""} onClick={() => handleNav3Change("audit")}>{t("nav3.audit", "Audit")}</button>
          <button className={activeNav3 === "logs" ? "active" : ""} onClick={() => handleNav3Change("logs")}>{t("nav3.logs", "Logs")}</button>
          <button className={activeNav3 === "metrics" ? "active" : ""} onClick={() => handleNav3Change("metrics")}>{t("nav3.metrics", "Metrics")}</button>
        </div>
      </aside>
      <main className="right-panel">
        <header className="page-header">
          <h1>{t(`titles.${activeNav3}`, activeNav3)}</h1>
        </header>
        <div className="tabs-container">
          <div className="tabs-list">
            {nav3Tabs[activeNav3].map((tab) => (
              <button key={tab.id} className={`tab-btn ${activeTab === tab.id ? "active" : ""}`} onClick={() => setActiveTab(tab.id)}>{t(tab.labelKey, tab.id)}</button>
            ))}
          </div>
        </div>
        <div className="tab-content">{renderContent()}</div>
      </main>
    </div>
  );
}
