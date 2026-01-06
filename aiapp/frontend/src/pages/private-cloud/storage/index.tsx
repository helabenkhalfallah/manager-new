// ============================================================
// PRIVATE-CLOUD / STORAGE - NAS-HA Layout
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import GeneralTab from "./general/GeneralTab";
import PartitionsTab from "./general/PartitionsTab";
import SnapshotsTab from "./general/SnapshotsTab";
import AccessesTab from "./general/AccessesTab";
import MetricsTab from "./general/MetricsTab";
import TasksTab from "./general/TasksTab";
import "./styles.css";

const tabs = [
  { id: "general", labelKey: "tabs.general" },
  { id: "partitions", labelKey: "tabs.partitions" },
  { id: "snapshots", labelKey: "tabs.snapshots" },
  { id: "accesses", labelKey: "tabs.accesses" },
  { id: "metrics", labelKey: "tabs.metrics" },
  { id: "tasks", labelKey: "tabs.tasks" },
];

export default function StoragePage() {
  const { t } = useTranslation("private-cloud/storage");
  const [searchParams, setSearchParams] = useSearchParams();
  const serviceId = searchParams.get("serviceId") || "";
  const [activeTab, setActiveTab] = useState(searchParams.get("tab") || "general");

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setSearchParams({ serviceId, tab: tabId });
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "general": return <GeneralTab serviceId={serviceId} />;
      case "partitions": return <PartitionsTab serviceId={serviceId} />;
      case "snapshots": return <SnapshotsTab serviceId={serviceId} />;
      case "accesses": return <AccessesTab serviceId={serviceId} />;
      case "metrics": return <MetricsTab serviceId={serviceId} />;
      case "tasks": return <TasksTab serviceId={serviceId} />;
      default: return <GeneralTab serviceId={serviceId} />;
    }
  };

  return (
    <div className="storage-page">
      <header className="storage-header">
        <h1>{t("title", "NAS-HA")}</h1>
        <span className="service-id">{serviceId}</span>
      </header>

      <nav className="storage-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => handleTabChange(tab.id)}
          >
            {t(tab.labelKey, tab.id)}
          </button>
        ))}
      </nav>

      <div className="storage-content">
        {renderTabContent()}
      </div>
    </div>
  );
}
