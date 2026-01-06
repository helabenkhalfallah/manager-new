// ============================================================
// SUPPORT PAGE - Support OVHcloud
// NAV1: general / NAV2: support
// NAV3: general (EchangeTab, ChatMaxTab, ContactUrgentTab)
// ============================================================

import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { EchangeTab } from "./general/EchangeTab";
import { ChatMaxTab } from "./general/ChatMaxTab";
import { ContactUrgentTab } from "./general/ContactUrgentTab";

interface SupportPageProps {
  initialTab?: string;
}

const tabIdMap: Record<string, string> = {
  "support-echange": "echange",
  "support-chat": "chat",
  "support-urgent": "urgent",
};

export default function SupportPage({ initialTab = "echange" }: SupportPageProps) {
  const { t } = useTranslation("general/support/index");
  const [activeTab, setActiveTab] = useState(initialTab);

  const tabs = [
    { id: "echange", label: t("tabs.echange", "Mes échanges") },
    { id: "chat", label: t("tabs.chat", "Chat Max") },
    { id: "urgent", label: t("tabs.urgent", "Contact urgent") },
  ];

  useEffect(() => {
    if (initialTab) {
      const mappedTab = tabIdMap[initialTab] || initialTab;
      if (tabs.find((tab) => tab.id === mappedTab)) {
        setActiveTab(mappedTab);
      }
    }
  }, [initialTab]);

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-header-content">
          <h1>{t("title", "Support")}</h1>
          <p className="page-subtitle">{t("subtitle", "Gérez vos demandes de support")}</p>
        </div>
        <a href="https://help.ovhcloud.com/csm/fr-support" target="_blank" rel="noopener noreferrer" className="page-header-link">
          {t("guides", "Guides et documentation")}
        </a>
      </div>

      <div className="tabs-container">
        <div className="tabs-list">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="tab-content">
        {activeTab === "echange" && <EchangeTab />}
        {activeTab === "chat" && <ChatMaxTab />}
        {activeTab === "urgent" && <ContactUrgentTab />}
      </div>
    </div>
  );
}
