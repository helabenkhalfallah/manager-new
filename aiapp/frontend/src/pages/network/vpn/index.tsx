// ============================================================
// NETWORK / VPN - Layout
// ============================================================

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import TunnelsTab from "./general/TunnelsTab";
import GeneralTab from "./general/GeneralTab";
import LogsTab from "./general/LogsTab";
import "./styles.css";

const tabs = [
  { id: "tunnels", labelKey: "tabs.tunnels" },
  { id: "general", labelKey: "tabs.general" },
  { id: "logs", labelKey: "tabs.logs" },
];

export default function VpnPage() {
  const { t } = useTranslation("network/vpn");
  const [searchParams, setSearchParams] = useSearchParams();
  const serviceId = searchParams.get("serviceId") || "";
  const [activeTab, setActiveTab] = useState(searchParams.get("tab") || "tunnels");

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setSearchParams({ serviceId, tab: tabId });
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "tunnels": return <TunnelsTab serviceId={serviceId} />;
      case "general": return <GeneralTab serviceId={serviceId} />;
      case "logs": return <LogsTab serviceId={serviceId} />;
      default: return <TunnelsTab serviceId={serviceId} />;
    }
  };

  return (
    <div className="vpn-page">
      <header className="vpn-header">
        <h1>{t("title", "VPN")}</h1>
        {serviceId && <span className="service-id">{serviceId}</span>}
      </header>

      <nav className="vpn-tabs">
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

      <div className="vpn-content">
        {renderTabContent()}
      </div>
    </div>
  );
}
