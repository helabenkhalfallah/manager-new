// ============================================================
// NETWORK / ANTI-DDOS-GAME - Layout
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import SummaryTab from "./general/SummaryTab";
import GeneralTab from "./general/GeneralTab";
import ProfilesTab from "./general/ProfilesTab";
import StatisticsTab from "./general/StatisticsTab";
import TasksTab from "./general/TasksTab";
import "./styles.css";

const tabs = [
  { id: "summary", labelKey: "tabs.summary" },
  { id: "general", labelKey: "tabs.general" },
  { id: "profiles", labelKey: "tabs.profiles" },
  { id: "statistics", labelKey: "tabs.statistics" },
  { id: "tasks", labelKey: "tabs.tasks" },
];

export default function AntiDdosGamePage() {
  const { t } = useTranslation("network/anti-ddos-game");
  const [searchParams, setSearchParams] = useSearchParams();
  const ipId = searchParams.get("ipId") || "";
  const [activeTab, setActiveTab] = useState(searchParams.get("tab") || "summary");

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setSearchParams({ ipId, tab: tabId });
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "summary": return <SummaryTab />;
      case "general": return <GeneralTab ipId={ipId} />;
      case "profiles": return <ProfilesTab ipId={ipId} />;
      case "statistics": return <StatisticsTab ipId={ipId} />;
      case "tasks": return <TasksTab ipId={ipId} />;
      default: return <SummaryTab />;
    }
  };

  return (
    <div className="anti-ddos-game-page">
      <header className="anti-ddos-game-header">
        <h1>{t("title", "Anti-DDoS Game")}</h1>
        {ipId && <span className="ip-id">{ipId}</span>}
      </header>

      <nav className="anti-ddos-game-tabs">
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

      <div className="anti-ddos-game-content">
        {renderTabContent()}
      </div>
    </div>
  );
}
